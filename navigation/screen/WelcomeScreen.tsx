
import React from 'react';
import { StyleSheet, Text, View, Button, Image } from 'react-native';

export default function WelcomeScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>JOSÉ LUIS ANCHAPAXI</Text>
      
      <Image 
        source={{ uri: 'https://cdn-icons-png.flaticon.com/512/2885/2885417.png' }} 
        style={styles.image} 
        resizeMode="contain"
      />
      
      <Button 
        title="Ingresar" 
        onPress={() => navigation.replace('MainTabs')} 
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 50,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  image: {
    width: 200,
    height: 200,
  },
});