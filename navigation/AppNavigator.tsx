import AppNavigator from '../navigation/AppNavigator';
import { createStackNavigator } from '@react-navigation/stack';
import React from 'react';
import FavoritesScreen from '../Screens/FavoritesScreen';
import HomeScreen from '../Screens/HomeScreen';
import OfflineScreen from '../Screens/OfflineScreen';
import PokemonDetailScreen from '../Screens/PokemonDetailScreen';
import PokemonListScreen from '../Screens/PokemonListScreen';

export type RootStackParamList = {
  Home: undefined;
  PokemonList: { region: string };
  PokemonDetail: { name: string; region: string };
  Favorites: undefined;
  Offline: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();

const AppNavigator: React.FC = () => (
  <Stack.Navigator initialRouteName="Home">
    <Stack.Screen name="Home" component={HomeScreen} />
    <Stack.Screen name="PokemonList" component={PokemonListScreen} />
    <Stack.Screen name="PokemonDetail" component={PokemonDetailScreen} />
    <Stack.Screen name="Favorites" component={FavoritesScreen} />
    <Stack.Screen name="Offline" component={OfflineScreen} />
  </Stack.Navigator>
);

export default AppNavigator;