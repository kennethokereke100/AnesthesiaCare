import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Sidebar } from './src/pages/Sidebar';

export default function App() {
  return (
    <SafeAreaProvider>
      <Sidebar />
      <StatusBar style="auto" />
    </SafeAreaProvider>
  );
}

