import { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { usePokemonList } from '../hooks/usePokemonList';
import { usePokemonSearch } from '../hooks/usePokemonSearch';
import { PokedexHeader } from '../components/PokedexHeader';
import { PokemonCard } from '../components/PokemonCard';
import { PokemonSkeleton } from '../components/PokemonSkeleton';
import { FeedbackState } from '../components/FeedbackState';
import { styles } from './PokemonListScreen.styles';

export function PokemonListScreen() {
  const query = usePokemonList();
  const [search, setSearch] = useState('');
  const { width } = useWindowDimensions();
  const columns = width >= 900 ? 4 : width >= 620 ? 3 : 2;
  const searching = search.trim().length > 0;
  const onlineSearch = usePokemonSearch(search);
  const items = searching ? onlineSearch.items : query.items;
  const loading = searching ? onlineSearch.loading : query.loading;
  const error = searching ? onlineSearch.error : query.error;
  const retry = searching ? onlineSearch.retry : query.retry;
  const refresh = searching ? onlineSearch.retry : query.refresh;
  const openDetail = useCallback(
    (id: number) =>
      router.push({ pathname: '/pokemon/[id]', params: { id: String(id) } }),
    [],
  );
  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <FlatList
        key={columns}
        data={items}
        numColumns={columns}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <PokemonCard pokemon={item} onPress={openDetail} />
        )}
        contentContainerStyle={styles.content}
        columnWrapperStyle={styles.row}
        initialNumToRender={8}
        maxToRenderPerBatch={8}
        windowSize={7}
        keyboardShouldPersistTaps="handled"
        refreshControl={
          <RefreshControl
            refreshing={searching ? onlineSearch.loading : query.refreshing}
            onRefresh={refresh}
            tintColor="#CE4339"
          />
        }
        ListHeaderComponent={
          <View>
            <PokedexHeader />
            <View style={styles.searchBox}>
              <Text style={styles.searchIcon}>⌕</Text>
              <TextInput
                accessibilityLabel="Buscar Pokémon en línea por nombre o número"
                placeholder="Buscar por nombre o número…"
                placeholderTextColor="#83887B"
                value={search}
                onChangeText={setSearch}
                autoCapitalize="none"
                autoCorrect={false}
                returnKeyType="search"
                style={styles.searchInput}
              />
              {search ? (
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Limpiar búsqueda"
                  onPress={() => setSearch('')}
                  style={styles.clearButton}
                >
                  <Text style={styles.clearText}>×</Text>
                </Pressable>
              ) : null}
            </View>
            <View style={styles.sectionHeader}>
              <Text accessibilityRole="header" style={styles.sectionTitle}>
                {searching ? 'Resultados' : ''}
              </Text>
              <Text style={styles.count}>
                {loading
                  ? searching
                    ? 'BUSCANDO…'
                    : 'EXPLORANDO…'
                  : searching
                    ? `${items.length} RESULTADOS`
                    : `${query.items.length} / ${query.total} REGISTROS`}
              </Text>
            </View>
            {searching ? (
              <Text style={styles.searchHint}>
                Búsqueda en línea en PokéAPI.
              </Text>
            ) : null}
            {!searching && query.fromCache ? (
              <View style={styles.cacheBanner}>
                <Text style={styles.cacheText}>
                  {query.stale
                    ? 'Sin conexión · Mostrando tu última copia guardada.'
                    : 'Colección guardada en este dispositivo.'}
                </Text>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Actualizar colección"
                  onPress={query.refresh}
                  disabled={query.refreshing}
                  style={styles.cacheAction}
                >
                  <Text style={styles.cacheActionText}>Actualizar ↻</Text>
                </Pressable>
              </View>
            ) : null}
          </View>
        }
        ListEmptyComponent={
          loading ? (
            <PokemonSkeleton />
          ) : error && items.length === 0 ? (
            <FeedbackState
              title={searching ? 'No pudimos buscar' : 'No pudimos explorar'}
              message={error}
              actionLabel="Volver a intentar"
              onAction={retry}
            />
          ) : (
            <FeedbackState
              title="Ningún Pokémon por aquí"
              message={
                search
                  ? 'No encontramos coincidencias. Prueba otro nombre o número.'
                  : 'Todavía no hay Pokémon disponibles.'
              }
              actionLabel={search ? 'Limpiar búsqueda' : 'Actualizar'}
              onAction={search ? () => setSearch('') : query.refresh}
            />
          )
        }
        ListFooterComponent={
          <View style={styles.footer}>
            {error && items.length > 0 ? (
              <FeedbackState
                title="Tu colección sigue aquí"
                message={error}
                actionLabel="Reintentar"
                onAction={retry}
              />
            ) : null}
            {!searching && !query.loading && query.hasMore ? (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Cargar los siguientes 20 Pokémon"
                disabled={query.loadingMore || query.refreshing}
                onPress={query.loadMore}
                style={({ pressed }) => [
                  styles.loadButton,
                  pressed && styles.pressed,
                ]}
              >
                {query.loadingMore ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <Text style={styles.loadButtonText}>
                    Descubrir más Pokémon ↓
                  </Text>
                )}
              </Pressable>
            ) : null}
            {!searching &&
            !query.loading &&
            !query.hasMore &&
            query.items.length > 0 ? (
              <Text style={styles.endText}>
                Has explorado toda la colección.
              </Text>
            ) : null}
          </View>
        }
      />
    </SafeAreaView>
  );
}
