import { Button, ImageBackground, StyleSheet, Text, View } from 'react-native'
import React from 'react'
export default function WelcomeScreen({ navigation }: any) {
  
  /*
IMPLEMENTAR UN NAVEGADOR ANIDADO
USAR STACK COMO PRINCIPAL
y cualquier otro navegador como secundario

Colocar una imagen de fondo y un botón
Al presionar el botón se dirigirá al otro navegador
*/

  return (
    <ImageBackground
      source={require('../assets/647.jpg')}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.contenedor}>
        <Text style={styles.titulo}>
          Bienvenido
        </Text>

        <Button
          title="Ingresar"
          onPress={() => navigation.navigate("Top")}
        />
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },

  contenedor: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  titulo: {
    fontSize: 28,
    color: 'white',
    marginBottom: 20,
    fontWeight: 'bold',
  },
});


