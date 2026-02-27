import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, {useState} from 'react';
import FontAwesome from '@expo/vector-icons/FontAwesome';

export default function App() {
  const [contador, setContador] = useState(0);

  const incrementar = () => { setContador(contador + 1); };
  const decrementar = () => { setContador(contador - 1); };
  const resetar = () => { setContador(0); };
  
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Contador Digital</Text>

      <Text style={styles.numero}>{contador}</Text>

      <View style={styles.linhaDeBotoes}>
        <TouchableOpacity style={styles.botaoMenos} onPress={decrementar}>
          <FontAwesome name="minus" size={15} color="black" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.botaoReset} onPress={resetar}>
          <FontAwesome name="refresh" size={15} color="black" />
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.botaoMais} onPress={incrementar}>
        <FontAwesome name="plus" size={15} color="black" />
        </TouchableOpacity>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0d001f',
    alignItems: 'center',
    justifyContent: 'center',
  },
  titulo: {
    fontSize: 30,
    color: '#fff'
  },
  numero: {
    fontSize: 80,
    fontWeight: 'bold',
    color: '#fff'
  },
  linhaDeBotoes: {
    flexDirection: 'row',
    marginTop: 20,
    gap: 15
  },
  botaoMais: {
    backgroundColor: '#4CAF50',
    height: 50,
    width: 100,
    borderRadius: 30,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  botaoReset: {
    backgroundColor: '#f4f136',
    height: 50,
    width: 100,
    borderRadius: 30,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    
  },
  botaoMenos: {
    backgroundColor: '#F44336',
    height: 50,
    width: 100,
    borderRadius: 30,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  }
});
