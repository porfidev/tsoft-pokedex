const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const assert = require('node:assert/strict');
const { test } = require('node:test');
const Module = require('node:module');
const root = path.resolve(__dirname, '..');

const originalResolveFilename = Module._resolveFilename;

Module._resolveFilename = function (request, parent, isMain, options) {
  const resolveRequest = request.startsWith('@/')
    ? path.join(root, 'src', request.slice(2))
    : request;

  return originalResolveFilename.call(
    this,
    resolveRequest,
    parent,
    isMain,
    options,
  );
};

// Compile only the portable application layers with the project's existing compiler.
require.extensions['.ts'] = (module, filename) => {
  const source = fs.readFileSync(filename, 'utf8');
  const compiled = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
    },
    fileName: filename,
  });
  module._compile(compiled.outputText, filename);
};
const { createCache } = require(
  path.join(root, 'src/shared/storage/createCache.ts'),
);
const { AppError } = require(path.join(root, 'src/shared/errors/AppError.ts'));
const { createPokemonRepository } = require(
  path.join(root, 'src/features/pokemon/data/createPokemonRepository.ts'),
);
const { createPokemonUseCases } = require(
  path.join(root, 'src/features/pokemon/domain/pokemon.useCases.ts'),
);
const { mapPokemon, isPokemonDto, isPageDto } = require(
  path.join(root, 'src/features/pokemon/data/pokemon.mappers.ts'),
);
const resource = (name, id) => ({
  name,
  url: `https://pokeapi.co/api/v2/pokemon/${id}/`,
});
const page = {
  count: 40,
  next: 'https://pokeapi.co/api/v2/pokemon?offset=20&limit=20',
  results: [resource('bulbasaur', 1), resource('ivysaur', 2)],
};
const pokemon = {
  id: 1,
  name: 'bulbasaur',
  height: 7,
  weight: 69,
  base_experience: 64,
  types: [
    { slot: 2, type: resource('poison', 4) },
    { slot: 1, type: resource('grass', 12) },
  ],
  abilities: [{ is_hidden: false, ability: resource('overgrow', 65) }],
  stats: [{ base_stat: 45, stat: resource('hp', 1) }],
};
function storage(initial = null) {
  let saved = initial;
  return {
    read: async () => saved,
    write: async (_key, value) => {
      saved = value;
    },
    saved: () => saved,
  };
}

test('maps units, sorted types, abilities and statistics from the API', () => {
  assert.equal(isPokemonDto(pokemon), true);
  const mapped = mapPokemon(pokemon);
  assert.equal(mapped.height, 0.7);
  assert.equal(mapped.weight, 6.9);
  assert.deepEqual(mapped.types, ['grass', 'poison']);
  assert.deepEqual(mapped.stats, [{ name: 'hp', value: 45 }]);
  assert.match(mapped.imageUrl, /\/1.png$/);
});
test('rejects malformed DTOs and unsafe resource identifiers', () => {
  assert.equal(isPokemonDto({ ...pokemon, height: '7' }), false);
  assert.equal(isPokemonDto({ ...pokemon, stats: [{}] }), false);
  assert.equal(
    isPageDto({
      ...page,
      results: [{ name: 'invalid', url: 'https://example.com' }],
    }),
    false,
  );
});
test('use cases reject invalid IDs and offsets without calling the repository', () => {
  const useCases = createPokemonUseCases({
    getPage: () => assert.fail(),
    getDetail: () => assert.fail(),
  });
  for (const id of [0, -1, NaN, 1.5])
    assert.throws(() => useCases.getPokemon(id));
  assert.throws(() => useCases.listPokemon(-20));
});
test('requests the initial 20 Pokemon and derives summary artwork without 20 detail calls', async () => {
  const requests = [];
  const repository = createPokemonRepository(
    {
      get: async (request) => {
        requests.push(request);
        return page;
      },
    },
    createCache(storage()),
  );
  const result = await repository.getPage(0);
  assert.deepEqual(requests, ['pokemon?limit=20&offset=0']);
  assert.equal(result.source, 'network');
  assert.equal(result.data.items[0].id, 1);
  assert.equal(result.data.nextOffset, 2);
});
test('reuses fresh data without another request and restores it after restart', async () => {
  const disk = storage();
  const first = createPokemonRepository(
    { get: async () => pokemon },
    createCache(disk),
  );
  await first.getDetail(1);
  const restarted = createPokemonRepository(
    { get: () => assert.fail('Unexpected request') },
    createCache(disk),
  );
  const result = await restarted.getDetail(1);
  assert.equal(result.source, 'cache');
  assert.equal(result.data.name, 'bulbasaur');
});
test('refresh explicitly bypasses the cache', async () => {
  let requests = 0;
  const repository = createPokemonRepository(
    {
      get: async () => {
        requests++;
        return pokemon;
      },
    },
    createCache(storage()),
  );
  await repository.getDetail(1);
  await repository.getDetail(1, { refresh: true });
  assert.equal(requests, 2);
});
test('returns expired persisted data when the network fails', async () => {
  const disk = storage(
    JSON.stringify([
      ['pokemon:1', { savedAt: Date.now() - 90_000_000, value: pokemon }],
    ]),
  );
  const repository = createPokemonRepository(
    {
      get: async () => {
        throw new AppError('offline', 'network');
      },
    },
    createCache(disk),
  );
  const result = await repository.getDetail(1);
  assert.equal(result.source, 'cache');
  assert.equal(result.stale, true);
  assert.equal(result.data.name, 'bulbasaur');
});
test('does not hide a 404 behind a cached detail', async () => {
  const cache = createCache(storage());
  await cache.set('pokemon:1', pokemon);
  const repository = createPokemonRepository(
    {
      get: async () => {
        throw new AppError('not found', 'not-found');
      },
    },
    cache,
  );
  await assert.rejects(
    repository.getDetail(1, { refresh: true }),
    (error) => error.code === 'not-found',
  );
});
test('does not treat a cancelled request as an offline success', async () => {
  const cache = createCache(storage());
  await cache.set('pokemon:1', pokemon);
  const controller = new AbortController();
  const repository = createPokemonRepository(
    {
      get: async () => {
        controller.abort();
        throw new Error('cancelled');
      },
    },
    cache,
  );
  await assert.rejects(
    repository.getDetail(1, { signal: controller.signal, refresh: true }),
    /cancelled/,
  );
});
test('corrupt storage does not prevent a network request', async () => {
  const repository = createPokemonRepository(
    { get: async () => page },
    createCache(storage('invalid-json')),
  );
  assert.equal((await repository.getPage(0)).source, 'network');
});
test('disk write failures retain the in-memory cache', async () => {
  const cache = createCache({
    read: async () => null,
    write: async () => {
      throw new Error('disk full');
    },
  });
  await cache.set('pokemon:1', pokemon);
  assert.deepEqual((await cache.get('pokemon:1')).value, pokemon);
});
test('pagination ends when the server has no next page', async () => {
  const repository = createPokemonRepository(
    { get: async () => ({ ...page, next: null }) },
    createCache(storage()),
  );
  assert.equal((await repository.getPage(20)).data.nextOffset, null);
});
test('bounded cache evicts oldest resources rather than growing without limit', async () => {
  const cache = createCache(storage());
  for (let i = 0; i < 161; i++) await cache.set(`item:${i}`, i);
  assert.equal(await cache.get('item:0'), undefined);
  assert.equal((await cache.get('item:160')).value, 160);
});

test('search normalizes names and skips empty searches', async () => {
  const queries = [];
  const useCases = createPokemonUseCases({
    search: async (query) => {
      queries.push(query);
      return [];
    },
  });
  await useCases.searchPokemon('   ');
  await useCases.searchPokemon('  PIKA  ');
  assert.deepEqual(queries, ['pika']);
});

test('search requests the live catalog even with fresh cached results', async () => {
  const requests = [];
  const cache = createCache(storage());
  await cache.set('search-index:0', { ...page, next: null });
  const repository = createPokemonRepository(
    {
      get: async (request) => {
        requests.push(request);
        return {
          count: 2,
          next: null,
          results: [
            resource('pikachu', 25),
            resource('pikachu-rock-star', 10080),
          ],
        };
      },
    },
    cache,
  );
  const matches = await repository.search('pika');
  assert.deepEqual(
    matches.map((item) => item.id),
    [25, 10080],
  );
  assert.match(matches[0].imageUrl, /\/25.png$/);
  assert.deepEqual(
    (await repository.search('025')).map((item) => item.id),
    [25],
  );
  assert.deepEqual(await repository.search('missing'), []);
  assert.equal(requests.length, 3);
  assert.ok(
    requests.every((request) => request === 'pokemon?limit=2000&offset=0'),
  );
});

test('search follows catalog pagination and forwards cancellation', async () => {
  const controller = new AbortController();
  const requests = [];
  const repository = createPokemonRepository(
    {
      get: async (request, signal) => {
        assert.equal(signal, controller.signal);
        requests.push(request);
        return requests.length === 1
          ? page
          : { count: 40, next: null, results: [resource('pikachu', 25)] };
      },
    },
    createCache(storage()),
  );
  const matches = await repository.search('pika', {
    signal: controller.signal,
  });
  assert.deepEqual(
    matches.map((item) => item.id),
    [25],
  );
  assert.deepEqual(requests, [
    'pokemon?limit=2000&offset=0',
    'pokemon?limit=2000&offset=2',
  ]);
});

test('search reports network errors instead of showing stored results', async () => {
  const cache = createCache(storage());
  await cache.set('search-index:0', page);
  const repository = createPokemonRepository(
    {
      get: async () => {
        throw new AppError('offline', 'network');
      },
    },
    cache,
  );
  await assert.rejects(
    repository.search('bulba'),
    (error) => error.code === 'network',
  );
});

test('search rejects invalid API responses', async () => {
  const repository = createPokemonRepository(
    { get: async () => ({ results: [{}] }) },
    createCache(storage()),
  );
  await assert.rejects(
    repository.search('pika'),
    (error) => error.code === 'response',
  );
});
