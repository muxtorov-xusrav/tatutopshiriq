import React from 'react';
import { StyleSheet, View } from 'react-native';

import { colors } from '../theme/colors';

const palettes = {
  carrier: {
    hull: '#56616B',
    deck: '#3E4850',
    cabin: '#BFC8CE',
    accent: '#E6EDF0',
    cargo: '#8EA1AA',
  },
  cargo: {
    hull: '#245D7A',
    deck: '#E6EDF0',
    cabin: '#FFFFFF',
    accent: '#F2A65A',
    cargo: '#D75E4B',
  },
  fishing: {
    hull: '#2B7A78',
    deck: '#F8E7C9',
    cabin: '#FFFFFF',
    accent: '#F2A65A',
    cargo: '#A9D6E5',
  },
  icebreaker: {
    hull: '#C94F4F',
    deck: '#FFFFFF',
    cabin: '#E6EDF0',
    accent: '#9AD4E8',
    cargo: '#B7E1EA',
  },
  liner: {
    hull: '#184E77',
    deck: '#FFFFFF',
    cabin: '#F6FBFD',
    accent: '#F2A65A',
    cargo: '#DDE8ED',
  },
  sailboat: {
    hull: '#8A5A44',
    deck: '#F4E4C1',
    cabin: '#FFFFFF',
    accent: '#E85D75',
    cargo: '#FFFFFF',
  },
  submarine: {
    hull: '#4E6673',
    deck: '#384B55',
    cabin: '#8BA3AD',
    accent: '#F2A65A',
    cargo: '#9EB5BE',
  },
  tanker: {
    hull: '#315D5B',
    deck: '#DDE8ED',
    cabin: '#FFFFFF',
    accent: '#F2A65A',
    cargo: '#7BB0A8',
  },
  tugboat: {
    hull: '#D45D39',
    deck: '#F8E7C9',
    cabin: '#FFFFFF',
    accent: '#146C94',
    cargo: '#FFE3A3',
  },
};

export default function ShipDrawing({ type = 'liner', size = 'medium' }) {
  const palette = palettes[type] || palettes.liner;
  const isLarge = size === 'large';

  return (
    <View style={[styles.frame, isLarge && styles.frameLarge]}>
      <View style={styles.sky}>
        {type === 'sailboat' ? (
          <Sailboat palette={palette} isLarge={isLarge} />
        ) : type === 'submarine' ? (
          <Submarine palette={palette} isLarge={isLarge} />
        ) : (
          <ShipBody palette={palette} type={type} isLarge={isLarge} />
        )}
      </View>
      <View style={styles.waveRow}>
        <View style={styles.wave} />
        <View style={[styles.wave, styles.waveSoft]} />
        <View style={styles.wave} />
      </View>
    </View>
  );
}

function ShipBody({ isLarge, palette, type }) {
  return (
    <View style={[styles.ship, isLarge && styles.shipLarge]}>
      <View style={styles.deckRow}>
        {type === 'cargo' && (
          <View style={styles.containerStack}>
            <View style={styles.containerRow}>
              <Block color="#D75E4B" />
              <Block color="#F2A65A" />
              <Block color="#5FA8D3" />
            </View>
            <View style={styles.containerRow}>
              <Block color="#6EA96E" />
              <Block color="#D75E4B" />
            </View>
          </View>
        )}

        {type === 'tanker' && (
          <View style={styles.tankRow}>
            <View style={[styles.tank, { backgroundColor: palette.cargo }]} />
            <View style={[styles.tank, { backgroundColor: palette.cargo }]} />
            <View style={[styles.tank, { backgroundColor: palette.cargo }]} />
          </View>
        )}

        {type === 'carrier' && (
          <View style={styles.carrierDeck}>
            <View style={[styles.runwayLine, { backgroundColor: palette.accent }]} />
          </View>
        )}

        {type === 'icebreaker' && (
          <View style={styles.iceRow}>
            <View style={styles.iceBlock} />
            <View style={[styles.iceBlock, styles.iceBlockSmall]} />
          </View>
        )}

        <View style={[styles.cabin, { backgroundColor: palette.cabin }]}>
          <View style={[styles.window, { backgroundColor: palette.accent }]} />
          <View style={[styles.window, { backgroundColor: palette.accent }]} />
        </View>
      </View>

      <View style={[styles.deck, { backgroundColor: palette.deck }]} />
      <View style={[styles.hull, { backgroundColor: palette.hull }]}>
        <View style={[styles.hullNose, { borderLeftColor: palette.hull }]} />
      </View>
    </View>
  );
}

function Sailboat({ isLarge, palette }) {
  return (
    <View style={[styles.sailboat, isLarge && styles.sailboatLarge]}>
      <View style={[styles.mast, { backgroundColor: palette.hull }]} />
      <View style={[styles.sailMain, { borderRightColor: palette.cargo }]} />
      <View style={[styles.sailSide, { borderLeftColor: '#F6FBFD' }]} />
      <View style={[styles.sailHull, { backgroundColor: palette.hull }]}>
        <View style={[styles.sailHullNose, { borderLeftColor: palette.hull }]} />
      </View>
    </View>
  );
}

function Submarine({ isLarge, palette }) {
  return (
    <View style={[styles.submarine, isLarge && styles.submarineLarge]}>
      <View style={[styles.periscope, { backgroundColor: palette.deck }]} />
      <View style={[styles.subBody, { backgroundColor: palette.hull }]}>
        <View style={[styles.subNose, { backgroundColor: palette.hull }]} />
        <View style={[styles.subTail, { backgroundColor: palette.hull }]} />
        <View style={[styles.subWindow, { backgroundColor: palette.accent }]} />
        <View style={[styles.subWindow, { backgroundColor: palette.accent }]} />
        <View style={[styles.subWindow, { backgroundColor: palette.accent }]} />
      </View>
    </View>
  );
}

function Block({ color }) {
  return <View style={[styles.block, { backgroundColor: color }]} />;
}

const styles = StyleSheet.create({
  block: {
    borderColor: 'rgba(255,255,255,0.55)',
    borderRadius: 3,
    borderWidth: 1,
    height: 18,
    width: 24,
  },
  cabin: {
    alignItems: 'center',
    borderColor: 'rgba(24,49,61,0.14)',
    borderRadius: 6,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 4,
    height: 32,
    justifyContent: 'center',
    marginLeft: 'auto',
    marginRight: 18,
    paddingHorizontal: 8,
    width: 58,
  },
  carrierDeck: {
    backgroundColor: '#4E5B63',
    borderRadius: 4,
    height: 20,
    justifyContent: 'center',
    marginLeft: 8,
    width: 112,
  },
  containerRow: {
    flexDirection: 'row',
  },
  containerStack: {
    marginLeft: 6,
    marginTop: -8,
  },
  deck: {
    borderRadius: 5,
    height: 10,
    marginHorizontal: 13,
  },
  deckRow: {
    alignItems: 'flex-end',
    flexDirection: 'row',
    minHeight: 56,
  },
  frame: {
    backgroundColor: '#DDF0F5',
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    height: 118,
    overflow: 'hidden',
    width: '100%',
  },
  frameLarge: {
    height: 210,
  },
  hull: {
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 24,
    height: 34,
    marginLeft: 16,
    marginRight: 34,
  },
  hullNose: {
    borderBottomColor: 'transparent',
    borderBottomWidth: 34,
    borderLeftWidth: 34,
    borderTopColor: 'transparent',
    borderTopWidth: 0,
    height: 0,
    position: 'absolute',
    right: -30,
    top: 0,
    width: 0,
  },
  iceBlock: {
    backgroundColor: '#E9FAFF',
    borderColor: '#B7E1EA',
    borderRadius: 5,
    borderWidth: 1,
    height: 20,
    width: 34,
  },
  iceBlockSmall: {
    height: 15,
    marginTop: 5,
    width: 26,
  },
  iceRow: {
    alignItems: 'flex-end',
    flexDirection: 'row',
    gap: 5,
    marginLeft: 12,
  },
  mast: {
    height: 86,
    left: 82,
    position: 'absolute',
    top: 8,
    width: 4,
  },
  periscope: {
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
    height: 28,
    left: 82,
    position: 'absolute',
    top: 18,
    width: 28,
  },
  runwayLine: {
    borderRadius: 3,
    height: 4,
    marginLeft: 14,
    width: 76,
  },
  sailboat: {
    height: 100,
    marginTop: 4,
    width: 184,
  },
  sailboatLarge: {
    transform: [{ scale: 1.32 }],
  },
  sailHull: {
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 22,
    height: 28,
    left: 35,
    position: 'absolute',
    top: 78,
    width: 116,
  },
  sailHullNose: {
    borderBottomColor: 'transparent',
    borderBottomWidth: 28,
    borderLeftWidth: 28,
    borderTopColor: 'transparent',
    borderTopWidth: 0,
    height: 0,
    position: 'absolute',
    right: -25,
    width: 0,
  },
  sailMain: {
    borderBottomColor: 'transparent',
    borderBottomWidth: 66,
    borderRightWidth: 52,
    borderTopColor: 'transparent',
    borderTopWidth: 0,
    height: 0,
    left: 28,
    position: 'absolute',
    top: 18,
    width: 0,
  },
  sailSide: {
    borderBottomColor: 'transparent',
    borderBottomWidth: 58,
    borderLeftWidth: 48,
    borderTopColor: 'transparent',
    borderTopWidth: 0,
    height: 0,
    left: 90,
    position: 'absolute',
    top: 26,
    width: 0,
  },
  ship: {
    marginTop: 8,
    width: 210,
  },
  shipLarge: {
    transform: [{ scale: 1.34 }],
  },
  sky: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    paddingTop: 6,
  },
  subBody: {
    alignItems: 'center',
    borderRadius: 44,
    flexDirection: 'row',
    gap: 8,
    height: 48,
    justifyContent: 'center',
    marginTop: 42,
    width: 176,
  },
  subNose: {
    borderRadius: 32,
    height: 48,
    left: -15,
    position: 'absolute',
    width: 48,
  },
  subTail: {
    borderRadius: 8,
    height: 26,
    position: 'absolute',
    right: -18,
    transform: [{ rotate: '45deg' }],
    width: 26,
  },
  subWindow: {
    borderColor: 'rgba(255,255,255,0.7)',
    borderRadius: 7,
    borderWidth: 1,
    height: 14,
    width: 14,
  },
  submarine: {
    height: 100,
    width: 190,
  },
  submarineLarge: {
    transform: [{ scale: 1.32 }],
  },
  tank: {
    borderRadius: 12,
    height: 24,
    width: 34,
  },
  tankRow: {
    flexDirection: 'row',
    gap: 6,
    marginLeft: 8,
  },
  wave: {
    backgroundColor: colors.waterDark,
    borderRadius: 8,
    height: 8,
    opacity: 0.7,
    width: 62,
  },
  waveRow: {
    alignItems: 'center',
    backgroundColor: colors.water,
    flexDirection: 'row',
    gap: 10,
    height: 24,
    justifyContent: 'center',
  },
  waveSoft: {
    opacity: 0.45,
  },
  window: {
    borderRadius: 4,
    height: 8,
    width: 8,
  },
});
