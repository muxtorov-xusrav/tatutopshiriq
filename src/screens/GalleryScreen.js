import React from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import ShipDrawing from '../components/ShipDrawing';
import { getCategoryById, ships } from '../data/ships';
import { colors, shadows } from '../theme/colors';

export default function GalleryScreen({ navigation }) {
  return (
    <View style={styles.screen}>
      <FlatList
        data={ships}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.title}>Rasmlar galereyasi</Text>
            <Text style={styles.subtitle}>
              Istalgan rasmni bosing va kema haqida batafsil ma'lumotni oching.
            </Text>
          </View>
        }
        renderItem={({ item }) => {
          const category = getCategoryById(item.categoryId);

          return (
            <TouchableOpacity
              activeOpacity={0.86}
              onPress={() => navigation.navigate('ShipDetails', { shipId: item.id })}
              style={[styles.galleryCard, shadows.card]}
            >
              <ShipDrawing type={item.drawing} />
              <View style={styles.cardBody}>
                <Text numberOfLines={2} style={styles.shipName}>
                  {item.name}
                </Text>
                <Text numberOfLines={1} style={styles.category}>
                  {category?.icon} {category?.name}
                </Text>
              </View>
            </TouchableOpacity>
          );
        }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  cardBody: {
    padding: 10,
  },
  category: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '800',
    marginTop: 5,
  },
  content: {
    padding: 16,
    paddingBottom: 94,
  },
  galleryCard: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    flex: 1,
    marginBottom: 12,
    overflow: 'hidden',
  },
  header: {
    marginBottom: 14,
  },
  row: {
    gap: 12,
  },
  screen: {
    backgroundColor: colors.background,
    flex: 1,
  },
  shipName: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '900',
    lineHeight: 19,
    minHeight: 38,
  },
  subtitle: {
    color: colors.textMuted,
    fontSize: 15,
    lineHeight: 22,
    marginTop: 6,
  },
  title: {
    color: colors.text,
    fontSize: 24,
    fontWeight: '900',
  },
});
