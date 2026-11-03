import { router } from 'expo-router';
import {
  Pressable,
  RefreshControl,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { usePokemonDetail } from '../hooks/usePokemonDetail';
import { displayName, pokemonNumber, typeColors } from '../pokemon.constants';
import { PokedexHeader } from '../components/PokedexHeader';
import { PokemonArtwork } from '../components/PokemonArtwork';
import { TypeBadge } from '../components/TypeBadge';
import { StatBar } from '../components/StatBar';
import { FeedbackState } from '../components/FeedbackState';
import type { PokemonDetailScreenProps } from './PokemonDetailScreen.types';
import { heroStyle, styles } from './PokemonDetailScreen.styles';

export function PokemonDetailScreen({ id }: PokemonDetailScreenProps) {
  const query = usePokemonDetail(id);
  const pokemon = query.result?.data;
  const palette =
    typeColors[pokemon?.types[0] ?? 'normal'] ?? typeColors.normal;
  function goBack() {
    if (router.canGoBack()) router.back();
    else router.replace('/');
  }
  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <ScrollView
        contentContainerStyle={styles.content}
        refreshControl={
          <RefreshControl
            refreshing={query.refreshing}
            onRefresh={query.refresh}
            tintColor="#CE4339"
          />
        }
      >
        <PokedexHeader />
        <View style={styles.nav}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Volver a la colección"
            onPress={goBack}
            style={styles.back}
          >
            <Text style={styles.backIcon}>←</Text>
          </Pressable>
        </View>
        {query.loading ? (
          <FeedbackState
            loading
            title="Conociendo a tu Pokémon"
            message="Preparando todos los detalles…"
          />
        ) : null}
        {query.error ? (
          <FeedbackState
            title={
              pokemon ? 'No pudimos actualizar' : 'No pudimos cargar la ficha'
            }
            message={query.error}
            actionLabel="Volver a intentar"
            onAction={query.refresh}
          />
        ) : null}
        {pokemon ? (
          <>
            <View style={[styles.hero, heroStyle(palette.background)]}>
              <Text style={styles.watermark}>{pokemonNumber(pokemon.id)}</Text>
              <Text style={styles.number}>
                {pokemonNumber(pokemon.id)} / POKÉMON
              </Text>
              <Text accessibilityRole="header" style={styles.name}>
                {displayName(pokemon.name)}
              </Text>
              <View style={styles.badges}>
                {pokemon.types.map((type) => (
                  <TypeBadge key={type} type={type} />
                ))}
              </View>
              <PokemonArtwork
                key={pokemon.id}
                uri={pokemon.imageUrl}
                name={pokemon.name}
                large
              />
            </View>
            {query.result?.source === 'cache' ? (
              <View style={styles.cacheBanner}>
                <Text style={styles.cacheText}>
                  {query.result.stale
                    ? 'Sin conexión. Esta es la última ficha guardada.'
                    : 'Ficha disponible desde tu colección guardada.'}
                </Text>
                <Pressable
                  accessibilityRole="button"
                  onPress={query.refresh}
                  disabled={query.refreshing}
                  style={styles.updateButton}
                >
                  <Text style={styles.updateText}>Actualizar ↻</Text>
                </Pressable>
              </View>
            ) : null}
            <View style={styles.measurements}>
              <View style={styles.measure}>
                <Text style={styles.measureValue}>
                  {pokemon.height.toLocaleString('es-MX')}
                  <Text style={styles.unit}> m</Text>
                </Text>
                <Text style={styles.measureLabel}>ALTURA</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.measure}>
                <Text style={styles.measureValue}>
                  {pokemon.weight.toLocaleString('es-MX')}
                  <Text style={styles.unit}> kg</Text>
                </Text>
                <Text style={styles.measureLabel}>PESO</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.measure}>
                <Text style={styles.measureValue}>
                  {pokemon.baseExperience}
                </Text>
                <Text style={styles.measureLabel}>EXP. BASE</Text>
              </View>
            </View>
            <View style={styles.section}>
              <View style={styles.sectionTop}>
                <Text accessibilityRole="header" style={styles.sectionTitle}>
                  Estadísticas base
                </Text>
                <Text style={styles.sectionTag}>ATRIBUTOS</Text>
              </View>
              {pokemon.stats.map((stat) => (
                <StatBar key={stat.name} stat={stat} />
              ))}
              <Text style={styles.total}>
                Total de puntos{' '}
                <Text style={styles.totalValue}>
                  {pokemon.stats.reduce((sum, stat) => sum + stat.value, 0)}
                </Text>
              </Text>
            </View>
            <View style={styles.section}>
              <Text accessibilityRole="header" style={styles.sectionTitle}>
                Habilidades
              </Text>
              <View style={styles.abilities}>
                {pokemon.abilities.map((ability) => (
                  <View key={ability.name} style={styles.ability}>
                    <Text style={styles.abilityName}>
                      {displayName(ability.name)}
                    </Text>
                    <Text style={styles.abilityTag}>
                      {ability.hidden ? 'OCULTA' : 'ESTÁNDAR'}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          </>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}
