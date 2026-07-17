import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Button, ScrollView } from 'react-native';
import { ref, update, remove, get } from 'firebase/database';
import { database } from '../../config/firebase';


export default function Screen3() {
  const [editId, setEditId] = useState('');
  const [monto, setMonto] = useState('');
  const [categoria, setCategoria] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [deleteId, setDeleteId] = useState('');

  const loadForEdit = () => {
    if (!editId) return;
    get(ref(database, `mascotas/${editId}`)).then((snap) => {
      if (snap.exists()) {
        const val = snap.val();
        setMonto(val.monto.toString());
        setCategoria(val.categoria);
        setDescripcion(val.descripcion);
      } else {
        alert('Registro no encontrado');
      }
    });
  };

  const handleUpdate = () => {
    if (!editId || !monto || !categoria || !descripcion) {
      alert('Complete todos los campos para editar.');
      return;
    }

    update(ref(database, `mascotas/${editId}`), {
      monto: Number(monto),
      categoria,
      descripcion,
    })
      .then(() => {
        alert('El registro se ha editado.');
        setEditId('');
        setMonto('');
        setCategoria('');
        setDescripcion('');
      })
      .catch((err) => alert(err.message));
  };

  const handleDelete = () => {
    if (!deleteId) {
      alert('Ingrese un ID para eliminar.');
      return;
    }

    remove(ref(database, `mascotas/${deleteId}`))
      .then(() => {
        alert('Registro eliminado.');
        setDeleteId('');
      })
      .catch((err) => alert(err.message));
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.sectionTitle}>Editar Registro</Text>
      <View style={styles.row}>
        <TextInput 
          style={[styles.input, { flex: 1, marginRight: 10 }]} 
          placeholder="Ingresar id" 
          value={editId} 
          onChangeText={setEditId}
          keyboardType="numeric"
        />
        <Button title="Cargar" onPress={loadForEdit} />
      </View>
      
      <TextInput style={styles.input} placeholder="Monto" value={monto} onChangeText={setMonto} keyboardType="numeric" />
      <TextInput style={styles.input} placeholder="Categoría" value={categoria} onChangeText={setCategoria} />
      <TextInput style={styles.input} placeholder="Descripción" value={descripcion} onChangeText={setDescripcion} multiline />
      <Button title="Editar" onPress={handleUpdate} />

      <View style={styles.separator} />

      <Text style={styles.sectionTitle}>Eliminar Registro</Text>
      <TextInput 
        style={styles.input} 
        placeholder="Ingresar id" 
        value={deleteId} 
        onChangeText={setDeleteId}
        keyboardType="numeric"
      />
      <Button title="Eliminar" color="red" onPress={handleDelete} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#fff',
    justifyContent: 'center',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
  },
  separator: {
    height: 1,
    backgroundColor: '#ccc',
    marginVertical: 20,
  },
});