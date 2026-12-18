import { View, Text, FlatList, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { ConcertCard } from '@/components/ConcertCard';
import { EmptyState } from '@/components/EmptyState';
import { useFavorites } from '@/context/FavoritesContext';
import { concerts } from '@/data/concerts';
import { Colors } from '@/theme/colors';

export default function FavoritesScreen() {
  const { favorites, isFavorite, toggleFavorite } = useFavorites();
  const favs = concerts.filter((c) => favorites.includes(c.id));

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Favorit</Text>
        <Text style={styles.subtitle}>{favs.length} konser</Text>
      </View>
      {favs.length === 0
        ? <EmptyState icon="heart-outline" title="Belum Ada Favorit" message="Ketuk ikon hati di konser untuk menyimpan." actionLabel="Jelajahi" onAction={() => router.navigate('/(tabs)')} />
        : (
          <FlatList
            data={favs}
            keyExtractor={(c) => c.id}
            renderItem={({ item, index }) => (
              <ConcertCard
                concert={item}
                onPress={() => router.push(`/concert/${item.id}`)}
                isFavorite={isFavorite(item.id)}
                onToggleFavorite={() => toggleFavorite(item.id)}
                index={index}
              />
            )}
            contentContainerStyle={styles.list}
            showsVerticalScrollIndicator={false}
          />
        )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  header: { paddingHorizontal: 16, paddingTop: 10, paddingBottom: 12, flexDirection: 'row', alignItems: 'baseline', gap: 8 },
  title: { fontSize: 22, fontWeight: '700', color: Colors.text },
  subtitle: { fontSize: 13, color: Colors.textMuted },
  list: { paddingHorizontal: 16, paddingBottom: 24 },
});
