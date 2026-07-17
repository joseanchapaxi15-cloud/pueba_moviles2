import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TextInput, Button, Alert, FlatList } from 'react-native';
import { ref, get, onValue } from 'firebase/database';
import { database } from '../../config/firebase';
import Informacion from '../../components/Infromacion';


export default function Screen2() {
 
  const [searchId, setSearchId] = useState('');
  const [singlePet, setSinglePet] = useState<any>(null);
  const [petsList, setPetsList] = useState<any[]>([]);

  
  useEffect(() => {
    const petsRef = ref(database, 'mascotas');
    const unsubscribe = onValue(petsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const formattedList = Object.keys(data).map((key) => ({
          ...data[key],
        }));
        setPetsList(formattedList);
      } else {
        setPetsList([]);
      }
    });

    return () => unsubscribe(); 
  }, []);

  const handleSearch = () => {
    if (!searchId) {
      alert( 'Ingrese un ID para buscar.');
      return;
    }
    get(ref(database, `mascotas/${searchId}`))
      .then((snapshot) => {
        if (snapshot.exists()) {
          setSinglePet(snapshot.val());
        } else {
         alert( 'No existe registro con ese ID.');
          setSinglePet(null);
        }
      })
      .catch((err) => alert( err.message));
  };

  const showDetailsAlert = (item: any) => {
    Alert.alert(
      `Detalles de ${item.nombre}`,
      `ID: ${item.id}\nMonto: $${item.monto}\nCategoría: ${item.categoria}\nDescripción: ${item.descripcion}`
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Buscar Registro</Text>
      <View style={styles.row}>
        <TextInput 
          style={[styles.input, { flex: 1, marginRight: 10 }]} 
          placeholder="Ingresar id" 
          value={searchId} 
          onChangeText={setSearchId}
          keyboardType="numeric"
        />
        <Button title="Leer" onPress={handleSearch} />
      </View>

      {singlePet && (
        <View style={styles.singleResult}>
          <Text style={styles.resultText}>Monto: ${singlePet.monto}  |  Categoría: {singlePet.categoria}</Text>
          <Text style={styles.descText}>Descripción: {singlePet.descripcion}</Text>
        </View>
      )}

      <View style={styles.separator} />

      <Text style={styles.sectionTitle}>Lista de Mascotas</Text>
      <FlatList
        data={petsList}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
        
          <Informacion item={item} onPress={() => showDetailsAlert(item)} />
        )}
        ListEmptyComponent={<Text style={{ textAlign: 'center' }}>No hay registros disponibles.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 10,
  },
  singleResult: {
    padding: 10,
    backgroundColor: '#f5f5f5',
    borderRadius: 5,
    marginBottom: 15,
  },
  resultText: {
    fontWeight: 'bold',
  },
  descText: {
    marginTop: 5,
  },
  separator: {
    height: 1,
    backgroundColor: '#eee',
    marginVertical: 15,
  },
});