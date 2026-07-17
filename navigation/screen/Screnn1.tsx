
import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, Button, Alert, ScrollView } from 'react-native';
import { ref, set } from 'firebase/database';
import { database } from '../../config/firebase';


export default function Screen1() {
 
  const [id, setId] = useState('');
  const [nombre, setNombre] = useState('');
  const [monto, setMonto] = useState('');
  const [categoria, setCategoria] = useState('');
  const [descripcion, setDescripcion] = useState('');

  const handleRegister = () => {
    if (!id || !nombre || !monto || !categoria || !descripcion) {
      Alert.alert('Error', 'Por favor complete todos los campos.');
      return;
    }

    set(ref(database, `mascotas/${id}`), {
      id,
      nombre,
      monto: Number(monto),
      categoria,
      descripcion
    })
    .then(() => {
      alert( 'El registro se agregó correctamente.');
    
      setId('');
      setNombre('');
      setMonto('');
      setCategoria('');
      setDescripcion('');
    })
    .catch((error) => {
      Alert.alert('Error', error.message);
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Registrar Mascota</Text>
      
      <TextInput style={styles.input} placeholder="Ingresar id" value={id} onChangeText={setId} keyboardType="numeric" />
      <TextInput style={styles.input} placeholder="Nombre de Mascota" value={nombre} onChangeText={setNombre} />
      <TextInput style={styles.input} placeholder="Ingresar monto" value={monto} onChangeText={setMonto} keyboardType="numeric" />
      <TextInput style={styles.input} placeholder="Categoría" value={categoria} onChangeText={setCategoria} />
      <TextInput style={styles.input} placeholder="Descripción" value={descripcion} onChangeText={setDescripcion} multiline />

      <Button title="Registrar" onPress={handleRegister} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 10,
    marginBottom: 12,
  },
});