import { GlassSource, GlassTabBar } from '@rajolabs/glass';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

const Icon = ({ d, color, fill = 'none' }: { d: string; color: any; fill?: any }) => (
  <Svg width={24} height={24} viewBox="0 0 24 24">
    <Path d={d} stroke={color} fill={fill} strokeWidth={2}
      strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const tabs = [
  { label: 'Listen', icon: (color: any) => <Icon color={color} fill={color} d="M7 4.5v15l13-7.5z" /> },
  { label: 'Library', icon: (color: any) => <Icon color={color} d="M4 4v16M9 4v16M13.5 5l6 14.5" /> },
  { label: 'Search', icon: (color: any) => <Icon color={color} d="M17 10.5a6.5 6.5 0 1 1-13 0a6.5 6.5 0 1 1 13 0M15.5 15.5l5 5" /> },
];

const colors = ['#FF7A3C', '#7B4DFF', '#12B5A5', '#F2C14E', '#E8486B'];

export default function App() {
  const [tab, setTab] = useState('Listen');

  return (
    <View style={styles.screen}>
      {/* Kandungan yang dilihat melalui kaca */}
      <GlassSource style={StyleSheet.absoluteFill}>
        <ScrollView contentContainerStyle={styles.page}>
          {Array.from({ length: 15 }, (_, i) => (
            <View key={i} style={[styles.card, { backgroundColor: colors[i % colors.length] }]}>
              <Text style={styles.title}>{tab} {i + 1}</Text>
            </View>
          ))}
        </ScrollView>
      </GlassSource>

      {/* Kaca mesti di sebelah GlassSource, bukan di dalamnya */}
      <View style={styles.bar}>
        <GlassTabBar tabs={tabs} selected={tab} onChange={setTab} accent="#FF9A3C" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#1B1430' },
  page: { padding: 16, paddingBottom: 140, gap: 12 },
  card: { height: 110, borderRadius: 20, padding: 16 },
  title: { color: '#fff', fontSize: 18, fontWeight: '700' },
  bar: { position: 'absolute', left: 16, right: 16, bottom: 32, alignItems: 'center' },
});
