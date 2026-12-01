import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useReader } from '@/reader/ReaderContext';

export default function Home() {
  const router = useRouter(); const { recent, current } = useReader();
  return <ScrollView contentContainerStyle={s.page}><Text style={s.brand}>ReadFlow</Text><Text style={s.tag}>Read clearly. Keep your place.</Text>
    <Pressable style={s.primary} onPress={() => router.push('/import')}><Text style={s.primaryText}>＋ Open document</Text></Pressable>
    {current && <Pressable style={s.continue} onPress={() => router.push({ pathname: '/reader', params: { id: current.id } })}><Text style={s.kicker}>CONTINUE READING</Text><Text style={s.title}>{current.name}</Text><Text style={s.muted}>Page {current.page + 1} · {current.format.toUpperCase()}</Text></Pressable>}
    <Text style={s.section}>Recent documents</Text>{recent.length === 0 ? <Text style={s.muted}>Your imported documents will appear here.</Text> : recent.map(d => <Pressable key={d.id} style={s.card} onPress={() => router.push({ pathname: '/reader', params: { id: d.id } })}><Text style={s.title}>{d.name}</Text><Text style={s.muted}>{d.format.toUpperCase()} · {d.pageCount ? `${d.pageCount} pages` : 'logical sections'}</Text></Pressable>)}
    <View style={s.row}><Pressable style={s.tile} onPress={() => router.push('/library')}><Text style={s.tileIcon}>▦</Text><Text>Library</Text></Pressable><Pressable style={s.tile} onPress={() => router.push('/history')}><Text style={s.tileIcon}>◷</Text><Text>History</Text></Pressable><Pressable style={s.tile} onPress={() => router.push('/settings')}><Text style={s.tileIcon}>⚙</Text><Text>Settings</Text></Pressable></View>
  </ScrollView>;
}
const s=StyleSheet.create({page:{padding:24,paddingTop:64,backgroundColor:'#F7F9FC',minHeight:'100%'},brand:{fontSize:34,fontWeight:'800',color:'#102A43'},tag:{fontSize:16,color:'#627D98',marginBottom:28},primary:{backgroundColor:'#2563EB',padding:18,borderRadius:16,alignItems:'center',marginBottom:24},primaryText:{color:'#fff',fontSize:17,fontWeight:'700'},continue:{backgroundColor:'#102A43',padding:20,borderRadius:18,marginBottom:28},kicker:{color:'#9CC5FF',fontWeight:'700',fontSize:12,letterSpacing:1},title:{fontSize:17,fontWeight:'700',color:'#102A43',marginTop:7},continueTitle:{color:'#fff'},muted:{color:'#627D98',marginTop:5},section:{fontSize:21,fontWeight:'800',color:'#102A43',marginBottom:12},card:{backgroundColor:'#fff',padding:17,borderRadius:15,marginBottom:10},row:{flexDirection:'row',gap:10,marginTop:22},tile:{backgroundColor:'#fff',padding:15,borderRadius:15,alignItems:'center',flex:1},tileIcon:{fontSize:24,color:'#2563EB',marginBottom:7}});
