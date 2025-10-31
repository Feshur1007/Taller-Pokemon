import React, { useState, useEffect } from 'react';
import { View, Text, Button, FlatList, TouchableOpacity } from 'react-native';
import { getRegions } from '../utils/api';
import { isConnected } from '../utils/netInfo';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Home'>;

interface Props {
  navigation: HomeScreenNavigationProp;
}

const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const [regions, setRegions] = useState<{ name: string }[]>([]);
  const [offline, setOffline] = useState(false);

  useEffect(() => {
    isConnected().then((conn) => {
      setOffline(!conn);
      if (conn) {
        getRegions().then((data) => setRegions(data.results));
      }
    });
  }, []);

  useEffect(() => {
    if (offline) navigation.replace('Offline');
  }, [offline]);

  return (
    <View>
      <Text>Selecciona una región:</Text>
      <FlatList
        data={regions}
        keyExtractor={item => item.name}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => navigation.navigate('PokemonList', { region: item.name })}
          >
            <Text style={{ padding: 10, backgroundColor: '#eee', margin: 2 }}>{item.name}</Text>
          </TouchableOpacity>
        )}
      />
      <Button title="Favoritos" onPress={() => navigation.navigate('Favorites')} />
    </View>
  );
};

export default HomeScreen;