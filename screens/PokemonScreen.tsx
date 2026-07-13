import { Button, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import PokemonComponent from '../components/PokemonComponent'


export default function PokemonScreen() {

    const [pokemon, setPokemon] = useState("")
    const [datos, setDatos] = useState<any>(null)

    async function buscarPokemon() {

        try {

            const resp = await fetch(
                "https://pokeapi.co/api/v2/pokemon/" + pokemon.toLowerCase()
            )

            const json = await resp.json()

            setDatos(json)

        } catch (error) {
            alert("Pokémon no encontrado")
            setDatos(null)
        }

    }

    return (
        <View style={styles.container}>

            <Text style={styles.titulo}>
                Buscar Pokémon
            </Text>

            <TextInput
                placeholder="Ingrese un Pokémon"
                value={pokemon}
                onChangeText={setPokemon}
                style={styles.input}
            />

            <Button
                title="Buscar"
                onPress={buscarPokemon}
            />

            {
                datos &&
                <PokemonComponent datos={datos} />
            }

        </View>
    )
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        padding: 20
    },

    titulo: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 20,
        textAlign: "center"
    },

    input: {
        borderWidth: 1,
        borderColor: "gray",
        borderRadius: 8,
        padding: 10,
        marginBottom: 15
    }

})