import React, { useMemo, useState } from 'react';
import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import ShipCard from '../components/ShipCard';
import { categories, ships } from '../data/ships';
import { colors } from '../theme/colors';

export default function HomeScreen({ navigation }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategoryId, setSelectedCategoryId] = useState('all');

  const filteredShips = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return ships.filter((ship) => {
      const matchesCategory = selectedCategoryId === 'all' || ship.categoryId === selectedCategoryId;
      const matchesSearch = !query || ship.name.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategoryId]);

  return (
    <View style={styles.screen}>
      <FlatList
        data={filteredShips}
        keyExtractor={(item) => item.id}
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={styles.emptyIcon}>🔎</Text>
            <Text style={styles.emptyTitle}>Hech narsa topilmadi</Text>
            <Text style={styles.emptyText}>
              Boshqa so'z yozib ko'ring yoki boshqa kategoriya tanlang.
            </Text>
          </View>
        }
        ListHeaderComponent={
          <View style={styles.header}>
            <View style={styles.hero}>
              <Text style={styles.heroTitle}>Kemalar olami</Text>
              <Text style={styles.heroText}>
                Kema turlari, ularning vazifasi, tuzilishi va qiziqarli faktlarini o'rganing.
              </Text>
            </View>

            <TextInput
              autoCorrect={false}
              clearButtonMode="while-editing"
              onChangeText={setSearchQuery}
              placeholder="Kema nomini qidiring"
              placeholderTextColor={colors.textMuted}
              style={styles.searchInput}
              value={searchQuery}
            />

            <ScrollView
              contentContainerStyle={styles.categoryList}
              horizontal
              showsHorizontalScrollIndicator={false}
            >
              {categories.map((category) => {
                const isSelected = category.id === selectedCategoryId;

                return (
                  <TouchableOpacity
                    activeOpacity={0.85}
                    key={category.id}
                    onPress={() => setSelectedCategoryId(category.id)}
                    style={[styles.categoryButton, isSelected && styles.categoryButtonActive]}
                  >
                    <Text style={styles.categoryIcon}>{category.icon}</Text>
                    <Text
                      numberOfLines={1}
                      style={[styles.categoryText, isSelected && styles.categoryTextActive]}
                    >
                      {category.name}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            <Text style={styles.sectionTitle}>Kema turlari</Text>
          </View>
        }
        contentContainerStyle={styles.content}
        renderItem={({ item }) => (
          <ShipCard
            onPress={() => navigation.navigate('ShipDetails', { shipId: item.id })}
            ship={item}
          />
        )}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  categoryButton: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 7,
    marginRight: 10,
    minHeight: 42,
    paddingHorizontal: 12,
  },
  categoryButtonActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  categoryIcon: {
    fontSize: 17,
  },
  categoryList: {
    paddingTop: 14,
  },
  categoryText: {
    color: colors.text,
    fontSize: 13,
    fontWeight: '800',
  },
  categoryTextActive: {
    color: colors.surface,
  },
  content: {
    padding: 16,
    paddingBottom: 94,
  },
  emptyBox: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    padding: 26,
  },
  emptyIcon: {
    fontSize: 36,
  },
  emptyText: {
    color: colors.textMuted,
    fontSize: 14,
    lineHeight: 20,
    marginTop: 8,
    textAlign: 'center',
  },
  emptyTitle: {
    color: colors.text,
    fontSize: 19,
    fontWeight: '900',
    marginTop: 10,
  },
  header: {
    marginBottom: 4,
  },
  hero: {
    backgroundColor: colors.surfaceSoft,
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    padding: 18,
  },
  heroText: {
    color: colors.textMuted,
    fontSize: 15,
    lineHeight: 22,
    marginTop: 8,
  },
  heroTitle: {
    color: colors.primaryDark,
    fontSize: 27,
    fontWeight: '900',
    lineHeight: 32,
  },
  screen: {
    backgroundColor: colors.background,
    flex: 1,
  },
  searchInput: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    color: colors.text,
    fontSize: 16,
    marginTop: 14,
    minHeight: 48,
    paddingHorizontal: 14,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 21,
    fontWeight: '900',
    marginBottom: 12,
    marginTop: 16,
  },
});
