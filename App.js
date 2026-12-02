import React, { useRef, useState } from 'react';
import {
  Alert,
  SafeAreaView,
  ScrollView,
  Share,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { captureRef } from 'react-native-view-shot';
import * as Sharing from 'expo-sharing';

const THEMES = [
  { name: 'Candy', emoji: '🎂', colors: ['#FF758C', '#FF7EB3'] },
  { name: 'Ocean', emoji: '🎈', colors: ['#2193B0', '#6DD5ED'] },
  { name: 'Sunset', emoji: '🎉', colors: ['#FF9966', '#FF5E62'] },
  { name: 'Royal', emoji: '👑', colors: ['#654EA3', '#EAAFC8'] },
  { name: 'Forest', emoji: '🎁', colors: ['#11998E', '#38EF7D'] },
];

// {name} is replaced automatically
const TEMPLATES = {
  Heartfelt: [
    'Happy Birthday, {name}! Wishing you a year full of joy, love and everything your heart desires.',
    'Dear {name}, you make the world brighter just by being in it. May this year be your best one yet!',
    'Today is all about you, {name}. Thank you for being such a wonderful person. Have an amazing day!',
  ],
  Funny: [
    'Happy Birthday, {name}! You are not old, you are just a limited edition classic. 😄',
    "{name}, another year older but still not wiser. Let's celebrate anyway! 🍰",
    "Happy Birthday {name}! Calories don't count today. Eat all the cake! 🎂",
  ],
  'Short & Sweet': [
    'Happy Birthday, {name}! Have a fantastic day! 🎉',
    'Cheers to you, {name}! Enjoy your special day! 🥳',
    'Many happy returns, {name}! 💖',
  ],
  Formal: [
    'Dear {name}, please accept my warmest wishes for a very happy birthday and a prosperous year ahead.',
    'Wishing you good health, happiness and success on your birthday, {name}.',
  ],
};

export default function App() {
  const [name, setName] = useState('');
  const [sender, setSender] = useState('');
  const [tone, setTone] = useState('Heartfelt');
  const [variant, setVariant] = useState(0);
  const [themeIndex, setThemeIndex] = useState(0);
  const [busy, setBusy] = useState(false);
  const cardRef = useRef(null);

  const theme = THEMES[themeIndex];
  const list = TEMPLATES[tone];
  const message = list[variant % list.length].replace(
    /\{name\}/g,
    name.trim() || 'Friend'
  );
  const fullText = sender.trim() ? `${message}\n\n- ${sender.trim()}` : message;

  const shareImage = async () => {
    try {
      setBusy(true);
      const uri = await captureRef(cardRef, { format: 'png', quality: 1 });
      if (!(await Sharing.isAvailableAsync())) {
        Alert.alert('Sharing is not available on this device');
        return;
      }
      await Sharing.shareAsync(uri, {
        mimeType: 'image/png',
        dialogTitle: 'Send birthday card',
      });
    } catch (e) {
      Alert.alert('Could not share', String(e));
    } finally {
      setBusy(false);
    }
  };

  const shareText = () => Share.share({ message: fullText });

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Birthday Wish 🎂</Text>

        <TextInput
          style={styles.input}
          placeholder="Who is it for?"
          value={name}
          onChangeText={setName}
        />
        <TextInput
          style={styles.input}
          placeholder="Your name (optional)"
          value={sender}
          onChangeText={setSender}
        />

        <Text style={styles.label}>Style</Text>
        <View style={styles.row}>
          {Object.keys(TEMPLATES).map((t) => (
            <TouchableOpacity
              key={t}
              style={[styles.chip, tone === t && styles.chipActive]}
              onPress={() => {
                setTone(t);
                setVariant(0);
              }}
            >
              <Text style={tone === t ? styles.chipTextActive : styles.chipText}>
                {t}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>Colour</Text>
        <View style={styles.row}>
          {THEMES.map((th, i) => (
            <TouchableOpacity key={th.name} onPress={() => setThemeIndex(i)}>
              <LinearGradient
                colors={th.colors}
                style={[styles.dot, themeIndex === i && styles.dotActive]}
              />
            </TouchableOpacity>
          ))}
        </View>

        {/* The card: this view is captured as an image */}
        <View ref={cardRef} collapsable={false} style={styles.cardWrap}>
          <LinearGradient
            colors={theme.colors}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.card}
          >
            <Text style={styles.emoji}>{theme.emoji}</Text>
            <Text style={styles.cardTitle}>Happy Birthday!</Text>
            <Text style={styles.cardMsg}>{message}</Text>
            {sender.trim() ? (
              <Text style={styles.cardSender}>- {sender.trim()}</Text>
            ) : null}
          </LinearGradient>
        </View>

        <TouchableOpacity
          style={styles.btnOutline}
          onPress={() => setVariant(variant + 1)}
        >
          <Text style={styles.btnOutlineText}>🔄 Try another message</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.btn, busy && { opacity: 0.6 }]}
          onPress={shareImage}
          disabled={busy}
        >
          <Text style={styles.btnText}>
            {busy ? 'Preparing...' : '🖼️ Share as card image'}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btnTonal} onPress={shareText}>
          <Text style={styles.btnTonalText}>💬 Share as text</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  container: { padding: 16, paddingTop: 40 },
  title: { fontSize: 26, fontWeight: '800', marginBottom: 16 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
    fontSize: 16,
  },
  label: { fontWeight: '700', marginTop: 8, marginBottom: 6 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 8 },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#bbb',
  },
  chipActive: { backgroundColor: '#E91E63', borderColor: '#E91E63' },
  chipText: { color: '#333' },
  chipTextActive: { color: '#fff', fontWeight: '700' },
  dot: { width: 38, height: 38, borderRadius: 19, borderWidth: 3, borderColor: 'transparent' },
  dotActive: { borderColor: '#000' },
  cardWrap: { marginTop: 16, marginBottom: 16, borderRadius: 24, overflow: 'hidden' },
  card: { paddingHorizontal: 24, paddingVertical: 36, alignItems: 'center' },
  emoji: { fontSize: 64 },
  cardTitle: { color: '#fff', fontSize: 32, fontWeight: '800', marginVertical: 8 },
  cardMsg: { color: '#fff', fontSize: 18, lineHeight: 26, textAlign: 'center', marginTop: 8 },
  cardSender: { color: '#fff', fontSize: 18, fontStyle: 'italic', marginTop: 20 },
  btn: { backgroundColor: '#E91E63', padding: 14, borderRadius: 12, alignItems: 'center', marginTop: 8 },
  btnText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  btnTonal: { backgroundColor: '#FCE4EC', padding: 14, borderRadius: 12, alignItems: 'center', marginTop: 8 },
  btnTonalText: { color: '#AD1457', fontWeight: '700', fontSize: 16 },
  btnOutline: { borderWidth: 1, borderColor: '#E91E63', padding: 14, borderRadius: 12, alignItems: 'center' },
  btnOutlineText: { color: '#E91E63', fontWeight: '700', fontSize: 16 },
});
