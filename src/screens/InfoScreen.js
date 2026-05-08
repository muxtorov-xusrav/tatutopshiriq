import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { colors } from '../theme/colors';

const sections = [
  {
    title: 'Kema nima?',
    text:
      "Kema - suvda harakatlanadigan yirik suzuvchi vosita. U odamlar, yuklar, texnika yoki maxsus jihozlarni tashishi mumkin.",
  },
  {
    title: 'Kema nimalardan iborat?',
    text:
      "Asosiy qismlar: korpus, paluba, ustki qurilma, dvigatel, rul tizimi, langar va navigatsiya asboblari.",
  },
  {
    title: "Nega kemalar cho'kmaydi?",
    text:
      "Kema korpusi suvni siqib chiqaradi. Agar siqib chiqarilgan suv og'irligi kemaning og'irligidan katta bo'lsa, kema suv yuzasida turadi.",
  },
  {
    title: "Kemalar yo'lni qanday topadi?",
    text:
      "Navigatsiya uchun xaritalar, kompas, GPS, radar, mayoq va portlar bilan aloqa tizimlaridan foydalaniladi.",
  },
];

export default function InfoScreen() {
  return (
    <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.hero}>
        <Text style={styles.heroIcon}>⚓</Text>
        <Text style={styles.heroTitle}>Qisqa ma'lumot</Text>
        <Text style={styles.heroText}>
          Bu sahifada kemalarning tuzilishi, vazifasi va qanday harakatlanishi haqida sodda
          tushuntirishlar berilgan.
        </Text>
      </View>

      {sections.map((section) => (
        <View key={section.title} style={styles.section}>
          <Text style={styles.sectionTitle}>{section.title}</Text>
          <Text style={styles.sectionText}>{section.text}</Text>
        </View>
      ))}

      <View style={styles.note}>
        <Text style={styles.noteTitle}>Loyihani himoya qilish uchun fikr</Text>
        <Text style={styles.noteText}>
          Ilova kema turlarini ko'rsatadi, lokal ma'lumotlardan foydalanadi, qidiruv,
          kategoriyalar, navigatsiya, rasmlar galereyasi va batafsil ma'lumot sahifalariga ega.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 16,
    paddingBottom: 94,
  },
  hero: {
    alignItems: 'center',
    backgroundColor: colors.surfaceSoft,
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    padding: 20,
  },
  heroIcon: {
    fontSize: 42,
  },
  heroText: {
    color: colors.textMuted,
    fontSize: 15,
    lineHeight: 22,
    marginTop: 8,
    textAlign: 'center',
  },
  heroTitle: {
    color: colors.primaryDark,
    fontSize: 24,
    fontWeight: '900',
    marginTop: 10,
  },
  note: {
    backgroundColor: '#FFF5E8',
    borderColor: '#F3D5A9',
    borderRadius: 8,
    borderWidth: 1,
    marginTop: 14,
    padding: 16,
  },
  noteText: {
    color: colors.textMuted,
    fontSize: 15,
    lineHeight: 22,
    marginTop: 8,
  },
  noteTitle: {
    color: colors.text,
    fontSize: 17,
    fontWeight: '900',
  },
  section: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    marginTop: 14,
    padding: 16,
  },
  sectionText: {
    color: colors.textMuted,
    fontSize: 15,
    lineHeight: 22,
    marginTop: 8,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '900',
  },
});
