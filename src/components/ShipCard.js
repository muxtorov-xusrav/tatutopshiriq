import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { getCategoryById } from '../data/ships';
import { colors, shadows } from '../theme/colors';
import ShipDrawing from './ShipDrawing';

export default function ShipCard({ onPress, ship }) {
  const category = getCategoryById(ship.categoryId);

  return (
    <TouchableOpacity activeOpacity={0.86} onPress={onPress} style={[styles.card, shadows.card]}>
      <ShipDrawing type={ship.drawing} />

      <View style={styles.content}>
        <View style={styles.titleRow}>
          <Text style={styles.name}>{ship.name}</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{category?.icon}</Text>
          </View>
        </View>

        <Text style={styles.category}>{category?.name}</Text>
        <Text style={styles.description} numberOfLines={2}>
          {ship.purpose}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignItems: 'center',
    backgroundColor: colors.surfaceSoft,
    borderRadius: 8,
    height: 34,
    justifyContent: 'center',
    marginLeft: 10,
    width: 34,
  },
  badgeText: {
    fontSize: 17,
  },
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 14,
    overflow: 'hidden',
  },
  category: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: '800',
    marginTop: 4,
  },
  content: {
    padding: 14,
  },
  description: {
    color: colors.textMuted,
    fontSize: 14,
    lineHeight: 20,
    marginTop: 8,
  },
  name: {
    color: colors.text,
    flex: 1,
    fontSize: 19,
    fontWeight: '900',
    lineHeight: 24,
  },
  titleRow: {
    alignItems: 'center',
    flexDirection: 'row',
  },
});
