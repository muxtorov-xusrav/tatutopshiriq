import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import InfoRow from '../components/InfoRow';
import ShipDrawing from '../components/ShipDrawing';
import { getCategoryById, getShipById } from '../data/ships';
import { colors, shadows } from '../theme/colors';

export default function ShipDetailsScreen({ navigation, route }) {
  const ship = getShipById(route.params?.shipId);

  if (!ship) {
    return (
      <View style={styles.notFound}>
        <Text style={styles.notFoundTitle}>Kema topilmadi</Text>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.button}>
          <Text style={styles.buttonText}>Orqaga</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const category = getCategoryById(ship.categoryId);

  return (
    <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={[styles.heroCard, shadows.card]}>
        <ShipDrawing type={ship.drawing} size="large" />
        <Text style={styles.name}>{ship.name}</Text>
        <Text style={styles.category}>
          {category?.icon} {category?.name}
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Vazifasi</Text>
        <Text style={styles.bodyText}>{ship.purpose}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Tavsif</Text>
        <Text style={styles.bodyText}>{ship.description}</Text>
      </View>

      <View style={styles.infoGrid}>
        <InfoRow label="Uzunligi" value={ship.length} />
        <InfoRow label="Tezligi" value={ship.speed} />
        <InfoRow label="Ekipaj" value={ship.crew} />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Qiziqarli faktlar</Text>
        {ship.facts.map((fact) => (
          <View key={fact} style={styles.factRow}>
            <View style={styles.factDot} />
            <Text style={styles.factText}>{fact}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  bodyText: {
    color: colors.textMuted,
    fontSize: 16,
    lineHeight: 24,
  },
  button: {
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: 8,
    justifyContent: 'center',
    minHeight: 48,
    paddingHorizontal: 18,
  },
  buttonText: {
    color: colors.surface,
    fontSize: 16,
    fontWeight: '900',
  },
  category: {
    color: colors.primary,
    fontSize: 15,
    fontWeight: '900',
    marginTop: 8,
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  factDot: {
    backgroundColor: colors.accent,
    borderRadius: 5,
    height: 9,
    marginRight: 10,
    marginTop: 7,
    width: 9,
  },
  factRow: {
    flexDirection: 'row',
    marginTop: 10,
  },
  factText: {
    color: colors.textMuted,
    flex: 1,
    fontSize: 15,
    lineHeight: 22,
  },
  heroCard: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    overflow: 'hidden',
    paddingBottom: 18,
  },
  infoGrid: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 14,
  },
  name: {
    color: colors.text,
    fontSize: 25,
    fontWeight: '900',
    lineHeight: 31,
    marginTop: 16,
    paddingHorizontal: 16,
    textAlign: 'center',
  },
  notFound: {
    alignItems: 'center',
    backgroundColor: colors.background,
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
  notFoundTitle: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '900',
    marginBottom: 16,
  },
  section: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    marginTop: 14,
    padding: 16,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '900',
    marginBottom: 8,
  },
});
