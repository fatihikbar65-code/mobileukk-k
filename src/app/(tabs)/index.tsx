import { useState, useCallback } from 'react';
import { View, Text, TextInput, Pressable, FlatList, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { router } from 'expo-router';
import { ConcertCard } from '@/components/ConcertCard';
import { useAuth } from '@/context/AuthContext';
import { useFavorites } from '@/context/FavoritesContext';
import { concerts, genres } from '@/data/concerts';
import { Colors } from '@/theme/colors';
import type { Concert } from '@/types';

export default function HomeScreen() {
  const { user } = useAuth();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('Semua');

  const filtered = concerts.filter((c) => {
    const q = search.toLowerCase();
    const matchQ = !q || c.title.toLowerCase().includes(q) || c.artist.toLowerCase().includes(q) || c.city.toLowerCase().includes(q);
    const matchG = genre === 'Semua' || c.genre === genre;
    return matchQ && matchG;
  });

  const renderCard = useCallback(
    ({ item, index }: { item: Concert; index: number }) => (
      <ConcertCard
        concert={item}
        onPress={() => router.push(`/concert/${item.id}`)}
        isFavorite={isFavorite(item.id)}
        onToggleFavorite={() => toggleFavorite(item.id)}
        index={index}
      />
    ),
    [isFavorite, toggleFavorite]
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <FlatList
        data={filtered}
        keyExtractor={(c) => c.id}
        renderItem={renderCard}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <View>
            {/* Header */}
            <View style={styles.topBar}>
              <View style={{ flex: 1 }}>
                <Text style={styles.greeting}>Halo, {user?.name?.split(' ')[0] ?? 'Sobat'} 👋</Text>
                <Text style={styles.greetSub}>Temukan konser favoritmu</Text>
              </View>
              <Pressable onPress={() => router.push('/(tabs)/profile')} style={styles.avatar}>
                <Text style={styles.avatarText}>{(user?.name ?? 'U')[0].toUpperCase()}</Text>
              </Pressable>
            </View>

            {/* Search */}
            <View style={styles.searchBox}>
              <MaterialIcons name="search" size={18} color={Colors.textMuted} />
              <TextInput
                value={search}
                onChangeText={setSearch}
                placeholder="Cari konser, artis, kota..."
                placeholderTextColor={Colors.textMuted}
                style={styles.searchInput}
              />
              {search.length > 0 && (
                <Pressable onPress={() => setSearch('')} hitSlop={8}>
                  <MaterialIcons name="close" size={16} color={Colors.textMuted} />
                </Pressable>
              )}
            </View>

            {/* Genre filter */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.genreList}>
              {genres.map((g) => (
                <Pressable
                  key={g}
                  onPress={() => setGenre(g)}
                  style={[styles.chip, g === genre && styles.chipActive]}
                >
                  <Text style={[styles.chipText, g === genre && styles.chipTextActive]}>{g}</Text>
                </Pressable>
              ))}
            </ScrollView>

            {/* Section label */}
            <View style={styles.sectionRow}>
              <Text style={styles.sectionLabel}>
                {search ? `Hasil "${search}"` : 'Semua Konser'}
              </Text>
              <Text style={styles.sectionCount}>{filtered.length} konser</Text>
            </View>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <MaterialIcons name="search-off" size={40} color={Colors.textMuted} />
            <Text style={styles.emptyText}>Tidak ada konser ditemukan</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  list: { paddingHorizontal: 16, paddingBottom: 24 },

  topBar: { flexDirection: 'row', alignItems: 'center', paddingTop: 12, marginBottom: 16 },
  greeting: { fontSize: 18, fontWeight: '700', color: Colors.text },
  greetSub: { fontSize: 13, color: Colors.textSecondary, marginTop: 2 },
  avatar: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: Colors.primary,
    alignItems: 'center', justifyContent: 'center',
  },
  avatarText: { fontSize: 16, fontWeight: '700', color: '#fff' },

  searchBox: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: Colors.surface, borderRadius: 12,
    paddingHorizontal: 14, height: 46,
    borderWidth: 1, borderColor: Colors.border,
    marginBottom: 14,
  },
  searchInput: { flex: 1, fontSize: 14, color: Colors.text },

  genreList: { gap: 8, paddingBottom: 14 },
  chip: {
    paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20,
    backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border,
  },
  chipActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  chipText: { fontSize: 13, fontWeight: '600', color: Colors.textSecondary },
  chipTextActive: { color: '#fff' },

  sectionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionLabel: { fontSize: 15, fontWeight: '700', color: Colors.text },
  sectionCount: { fontSize: 13, color: Colors.textMuted },

  empty: { alignItems: 'center', paddingTop: 48, gap: 10 },
  emptyText: { fontSize: 15, color: Colors.textSecondary },
});
