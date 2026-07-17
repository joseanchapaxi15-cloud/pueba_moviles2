
import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';


interface InformacionProps {
  item: {
    id: string;
    nombre: string;
    monto: number;
    categoria: string;
    descripcion: string;
  };
  onPress: () => void;
}

export default function Informacion({ item, onPress }: InformacionProps) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      {}
      <Text style={styles.text}>Mascota: {item.nombre}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 12,
    marginVertical: 6,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    backgroundColor: '#fafafa',
  },
  text: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});