import Pdf from 'react-native-pdf';
import { StyleSheet, Text, View } from 'react-native';

export function PdfSurface({ uri }: { uri: string }) {
  return <View style={s.wrap}><Pdf source={{ uri }} style={s.pdf} trustAllCerts={false} onError={() => undefined} /><Text style={s.note}>Native PDF preview. Text-to-speech is available only when extractable text is provided; ReadFlow will not invent text for scanned or protected PDFs.</Text></View>;
}
const s=StyleSheet.create({wrap:{flex:1},pdf:{flex:1},note:{padding:10,color:'#627D98',backgroundColor:'#fff',fontSize:12}});
