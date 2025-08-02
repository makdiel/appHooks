import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import UsuarioComponent from './Componentes/UsuarioComponent';

export default function App() {
  return (
    <View style={styles.container}>
      <Text>Aplicacion Calculo IMC Corporal!</Text>
      <UsuarioComponent></UsuarioComponent>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
