import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import TelaMediaScreen from './src/screens/TelaMediaScreen';
import ResultMediaScreen from './src/screens/ResultMediaScreen';


const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Media"
        screenOptions={{
          headerStyle: { backgroundColor: '#2196F3' },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
        <Stack.Screen
          name="Media"
          component={ TelaMediaScreen }
          options={{ title: 'Lançar Notas' }}
        />
        
        <Stack.Screen
          name="Result"
          component={ ResultMediaScreen }
          options={{ title: 'Resultado da média' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  )
}