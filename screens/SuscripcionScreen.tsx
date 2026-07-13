import { Button, StyleSheet, Switch, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'

/*
Crear una app que permita calcular el total de una suscripción
La app pedirá los siguientes datos:
Edad, País
()
Implementar un switch para usuarios adicionales (por defecto está desactivado)
- Switch - Usuarios Adicionales
Si se desea agregar usuarios adicionales se muestra un campo para escribirlos. 

Si el usuario es menor de 18 años paga la mitad de la suscripción
Si el usuario es de Ecuador, Colombia o Venezuela se descuenta 15%

Por cada usuario adicional se agrega $3 USD a la suscripción.
El costo de la suscripción es de $23 USD
*/

export default function SuscripcionScreen() {

    const [edad, setEdad] = useState("")
    const [pais, setPais] = useState("")
    const [usuarios, setUsuarios] = useState("")
    const [ver, setVer] = useState(false)
    const [total, setTotal] = useState(0)

    function calcular() {

        let precio = 23

        // Menores de edad pagan la mitad
        if (Number(edad) < 18) {
            precio = precio / 2
        }

        // Descuento por país
        if (
            pais.toLowerCase() == "ecuador" ||
            pais.toLowerCase() == "colombia" ||
            pais.toLowerCase() == "venezuela"
        ) {
            precio = precio * 0.85
        }

        // Usuarios adicionales
        if (ver) {
            precio = precio + (Number(usuarios) * 3)
        }

        setTotal(precio)

    }

    return (
        <View style={styles.container}>

            <Text style={styles.titulo}>
                Suscripción
            </Text>

            <Text>Edad</Text>

            <TextInput
                style={styles.input}
                keyboardType="numeric"
                value={edad}
                onChangeText={setEdad}
                placeholder="Ingrese su edad"
            />

            <Text>País</Text>

            <TextInput
                style={styles.input}
                value={pais}
                onChangeText={setPais}
                placeholder="Ingrese su país"
            />

            <View style={styles.switchContainer}>

                <Text>Usuarios adicionales</Text>

                <Switch
                    value={ver}
                    onChange={() => setVer(!ver)}
                />

            </View>

            {
                ver &&
                <TextInput
                    style={styles.input}
                    keyboardType="numeric"
                    value={usuarios}
                    onChangeText={setUsuarios}
                    placeholder="Número de usuarios"
                />
            }

            <Button
                title="Calcular"
                onPress={calcular}
            />

            <Text style={styles.total}>
                Total: ${total.toFixed(2)}
            </Text>

        </View>
    )
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        padding: 20
    },

    titulo: {
        fontSize: 28,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 20
    },

    input: {
        borderWidth: 1,
        borderColor: 'gray',
        borderRadius: 8,
        padding: 10,
        marginBottom: 15
    },

    switchContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15
    },

    total: {
        marginTop: 20,
        fontSize: 22,
        fontWeight: 'bold',
        textAlign: 'center'
    }

})