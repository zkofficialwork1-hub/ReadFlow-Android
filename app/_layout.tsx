import { Stack } from 'expo-router';
import { ReaderProvider } from '@/reader/ReaderContext';

export default function Layout() {
  return <ReaderProvider><Stack screenOptions={{ headerShown: false }} /></ReaderProvider>;
}
