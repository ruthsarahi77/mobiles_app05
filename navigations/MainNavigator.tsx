
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import WelcomeScreen from '../screens/WelcomeScreen';
import PokemonScreen from '../screens/PokemonScreen';
import SuscripcionScreen from '../screens/SuscripcionScreen';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

const Stack = createStackNavigator();
const Top = createMaterialTopTabNavigator();


// STACK
function MyStack() {
    return (
        <Stack.Navigator>

            <Stack.Screen
                name="Welcome"
                component={WelcomeScreen}
            />

            <Stack.Screen
                name="Top"
                component={MyTop}
            />

        </Stack.Navigator>
    );
}


// TOP TAB
function MyTop() {
    return (
        <Top.Navigator>

            <Top.Screen
                name="Pokemon"
                component={PokemonScreen}
            />

            <Top.Screen
                name="Suscripcion"
                component={SuscripcionScreen}
            />

        </Top.Navigator>
    );
}


// NAVEGADOR PRINCIPAL
export function MainNavegador() {
    return (
        <NavigationContainer>
            <MyStack />
        </NavigationContainer>
    );
}