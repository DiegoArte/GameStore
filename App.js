import React, { useState } from 'react';
import { StyleSheet, Text, View, Image, ScrollView, SafeAreaView, FlatList, TextInput   } from 'react-native';

// You can import supported modules from npm
import { Card } from 'react-native-paper';
import VIDEOJUEGOS from './datos.json';

// or any files within the Snack
import AssetExample from './components/AssetExample';

export default function App() {

  const [busqueda, setBusqueda] = useState('');

  const juegosFiltrados = VIDEOJUEGOS.filter((juego) =>
    juego.titulo.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>🎮 GameStore</Text>
      </View>

      <TextInput
        style={styles.buscador}
        placeholder="Buscar videojuego..."
        placeholderTextColor="#94a3b8"
        value={busqueda}
        onChangeText={(texto) => setBusqueda(texto)}
      />

      <FlatList 
        data={juegosFiltrados}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.img }} style={styles.image} />
            <View style={styles.info}>
              <Text style={styles.title}>{item.titulo}</Text>
              <Text style={styles.console}>{item.consola}</Text>
              <Text style={styles.price}>{item.precio}</Text>
            </View>
          </View>
        )}

      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#0f172a' },
  header: { backgroundColor: '#8b5cf6', padding: 20, alignItems: 'center' },
  headerTitle: { color: '#fff', fontSize: 24, fontWeight: 'bold' },
  buscador: {
    backgroundColor: '#1e293b', color: '#fff',
    margin: 15, padding: 15, borderRadius: 8, fontSize: 16,
    borderWidth: 1, borderColor: '#334155'
  },
  card: { backgroundColor: '#1e293b', flexDirection: 'row', margin: 15, padding: 15, borderRadius: 12 },
  image: { width: 80, height: 80, borderRadius: 8 },
  info: { marginLeft: 15, justifyContent: 'center' },
  title: { fontSize: 18, fontWeight: 'bold', color: '#f8fafc' },
  console: { color: '#94a3b8', marginTop: 4 },
  price: { color: '#10b981', fontSize: 16, fontWeight: 'bold', marginTop: 8 }
});
