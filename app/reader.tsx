import { useLocalSearchParams, useRouter } from 'expo-router';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useMemo, useState } from 'react';
import { useReader } from '@/reader/ReaderContext';
import { PdfSurface } from '@/reader/PdfSurface';

const speeds = [.5, .75, 1, 1.25, 1.5, 2, 2.5, 3];

export default function Reader() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { recent, speak, stop, speed, setSpeed, savePosition } = useReader();
  const document = recent.find(x => x.id === id) || recent[0];
  const [section, setSection] = useState(document?.sections[0]?.id || '0');
  const [sentence, setSentence] = useState(document?.sentence || 0);
  const activeSection = useMemo(() => document?.sections.find(x => x.id === section) || document?.sections[0], [document, section]);
  const sentences = activeSection?.text.match(/[^.!?]+[.!?]+|[^.!?]+$/g)?.map(x => x.trim()).filter(Boolean) ?? [];
  if (!document) return <View style={s.page}><Text>Document unavailable.</Text></View>;
  if (document.format === 'pdf') return <View style={s.page}><Text style={s.back} onPress={() => router.back()}>‹ Back</Text><Text style={s.name}>{document.name}</Text><PdfSurface uri={document.uri} /></View>;
  if (!activeSection) return <View style={s.page}><Text style={s.back} onPress={() => router.back()}>‹ Back</Text><Text style={s.heading}>No extractable text</Text><Text style={s.muted}>ReadFlow did not receive readable text and has not fabricated content.</Text></View>;
  const move = (delta: number) => { const next = Math.max(0, Math.min(sentences.length - 1, sentence + delta)); setSentence(next); void savePosition(document.id, 0, next); };
  const play = () => { const text = sentences[sentence]; if (text) { void savePosition(document.id, 0, sentence); speak(text); } };
  return <View style={s.page}>
    <Text style={s.back} onPress={() => router.back()}>‹ Back</Text>
    <View style={s.top}><View><Text style={s.name}>{document.name}</Text><Text style={s.muted}>{document.format.toUpperCase()} · Logical section reading</Text></View><Text style={s.bookmark} onPress={() => Alert.alert('Bookmark saved', 'This position is saved locally.')}>☆</Text></View>
    <ScrollView style={s.content}><Text style={s.heading}>{activeSection.title}</Text>{sentences.map((text, index) => <Text key={`${activeSection.id}-${index}`} style={[s.text, index === sentence && s.active]} onPress={() => { setSentence(index); void savePosition(document.id, 0, index); }}>{text} </Text>)}</ScrollView>
    <View style={s.controls}><Text style={s.kicker}>AUDIO READER · SENTENCE {sentence + 1}/{sentences.length}</Text><View style={s.row}><Pressable style={s.control} onPress={() => move(-1)}><Text>‹</Text></Pressable><Pressable style={s.play} onPress={play}><Text style={s.playText}>▶ Read</Text></Pressable><Pressable style={s.control} onPress={() => { stop(); move(1); }}><Text>›</Text></Pressable><Pressable style={s.control} onPress={stop}><Text>■</Text></Pressable></View><Text style={s.label}>Speed: {speed}x</Text><ScrollView horizontal>{speeds.map(value => <Pressable key={value} onPress={() => void setSpeed(value)} style={[s.speed, value === speed && s.selected]}><Text>{value}x</Text></Pressable>)}</ScrollView></View>
    <Text style={s.toc} onPress={() => Alert.alert('Topics', document.sections.map(x => x.title).join('\n'))}>☰ Topics · {document.sections.length}</Text>
  </View>;
}

const s = StyleSheet.create({ page: { flex: 1, backgroundColor: '#F7F9FC', paddingTop: 55 }, back: { color: '#2563EB', marginHorizontal: 22, marginBottom: 15, fontSize: 16 }, top: { paddingHorizontal: 22, flexDirection: 'row', justifyContent: 'space-between' }, name: { fontSize: 20, fontWeight: '800', color: '#102A43', maxWidth: 290 }, muted: { color: '#627D98', marginTop: 4 }, bookmark: { fontSize: 30, color: '#2563EB' }, content: { margin: 22, backgroundColor: '#fff', borderRadius: 16, padding: 20 }, heading: { fontSize: 24, fontWeight: '800', color: '#102A43', marginBottom: 16 }, text: { fontSize: 18, lineHeight: 30, color: '#243B53' }, active: { backgroundColor: '#DCEBFF', color: '#102A43' }, controls: { padding: 18, backgroundColor: '#102A43' }, kicker: { color: '#9CC5FF', fontSize: 11, fontWeight: '700' }, row: { flexDirection: 'row', gap: 10, alignItems: 'center', marginTop: 13 }, control: { width: 42, height: 42, borderRadius: 12, backgroundColor: '#DCEBFF', alignItems: 'center', justifyContent: 'center' }, play: { flex: 1, padding: 13, alignItems: 'center', backgroundColor: '#2563EB', borderRadius: 12 }, playText: { color: '#fff', fontWeight: '700' }, label: { color: '#D9E2EC', marginTop: 13 }, speed: { padding: 8, backgroundColor: '#fff', borderRadius: 8, marginRight: 7, marginTop: 7 }, selected: { backgroundColor: '#9CC5FF' }, toc: { padding: 17, textAlign: 'center', color: '#2563EB', backgroundColor: '#fff', fontWeight: '700' } });
