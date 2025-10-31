import { StackNavigationProp } from '@react-navigation/stack';
import React from 'react';
import { Button, Text, View } from 'react-native';
import { RootStackParamList } from '../navigation/AppNavigator';

type NavigationProp = StackNavigationProp<RootStackParamList, 'Offline'>;

interface Props {
  navigation: NavigationProp;
}

const OfflineScreen: React.FC<Props> = ({ navigation }) => (
  <View>
    <Text>No hay conexión a internet.</Text>
    <Button title="Ver favoritos" onPress={() => navigation.navigate('Favorites')} />
  </View>
);

export default OfflineScreen;