import { Image, StyleSheet, Text, View } from 'react-native'

export default function PokemonComponent(props: any) {

    const pokemon = props.datos

    return (
        <View style={styles.tarjeta}>

            <Text style={styles.nombre}>
                {pokemon.name.toUpperCase()}
            </Text>

            <Image
                source={{ uri: pokemon.sprites.front_default }}
                style={styles.imagen}
            />

            <Text>Altura: {pokemon.height}</Text>

            <Text>Peso: {pokemon.weight}</Text>

            <Text>Experiencia Base: {pokemon.base_experience}</Text>

        </View>
    )
}

const styles = StyleSheet.create({

    tarjeta: {
        marginTop: 20,
        borderWidth: 1,
        borderRadius: 10,
        padding: 15,
        alignItems: 'center'
    },

    nombre: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 10
    },

    imagen: {
        width: 150,
        height: 150,
        resizeMode: 'contain',
        marginBottom: 10
    }

})