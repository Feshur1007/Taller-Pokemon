import React, { useContext } from 'react';
import { View, FlatList, Text } from 'react-native';
import { FavoritesContext } from '../contexts/FavoritesContext';
import PokemonCard from '../components/PokemonCard';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type NavigationProp = StackNavigationProp<RootStackParamList, 'Favorites'>;

interface Props {
  navigation: NavigationProp;
}

const FavoritesScreen: React.FC<Props> = ({ navigation }) => {
  const { favorites } = useContext(FavoritesContext);

  return (
    <View>
      <Text>Favoritos</Text>
      <FlatList
        data={favorites}
        keyExtractor={item => item.name}
        renderItem={({ item }) => (
          <PokemonCard
            pokemon={item}
            onPress={() => navigation.navigate('PokemonDetail', { name: item.name, region: '' })}
          />
        )}
      />
    </View>
  );
};

export default FavoritesScreen;