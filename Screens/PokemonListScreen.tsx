import React, { useState, useEffect } from 'react';
import { View, FlatList, Text } from 'react-native';
import { getPokedexByRegion, getTypes, PokemonSpecies, Type } from '../utils/api';
import SearchBar from '../components/SearchBar';
import TypeDropdown from '../components/TypeDropdown';
import PokemonCard from '../components/PokemonCard';
import { isConnected } from '../utils/netInfo';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type NavigationProp = StackNavigationProp<RootStackParamList, 'PokemonList'>;

interface Props {
  navigation: NavigationProp;
  route: { params: { region: string } };
}

interface SimplePokemon {
  name: string;
  image?: string;
  types?: string[];
}

const PokemonListScreen: React.FC<Props> = ({ route, navigation }) => {
  const { region } = route.params;
  const [pokemons, setPokemons] = useState<SimplePokemon[]>([]);
  const [filtered, setFiltered] = useState<SimplePokemon[]>([]);
  const [types, setTypes] = useState<Type[]>([]);
  const [search, setSearch] = useState('');
  const [selectedType, setSelectedType] = useState('');

  useEffect(() => {
    isConnected().then((conn) => {
      if (!conn) return navigation.replace('Offline');
      getPokedexByRegion(region).then((data) => {
        // species only has name and url, fetch details for image and types
        Promise.all(data.pokemon_entries.map(async (entry) => {
          try {
            const detailRes = await fetch(`https://pokeapi.co/api/v2/pokemon/${entry.pokemon_species.name}/`);
            const detail = await detailRes.json();
            return {
              name: entry.pokemon_species.name,
              image: detail.sprites.front_default,
              types: detail.types.map((t: any) => t.type.name),
            };
          } catch {
            return { name: entry.pokemon_species.name };
          }
        })).then((allMons) => {
          setPokemons(allMons);
          setFiltered(allMons);
        });
      });
      getTypes().then((data) => setTypes(data.results));
    });
  }, [region]);

  useEffect(() => {
    let result = pokemons;
    if (search) {
      result = result.filter(p => p.name.includes(search.toLowerCase()));
    }
    if (selectedType) {
      result = result.filter(p => p.types?.includes(selectedType));
    }
    setFiltered(result);
  }, [search, selectedType, pokemons]);

  return (
    <View>
      <SearchBar value={search} onChange={setSearch} />
      <TypeDropdown types={types} selected={selectedType} onSelect={setSelectedType} />
      <FlatList
        data={filtered}
        keyExtractor={item => item.name}
        renderItem={({ item }) => (
          <PokemonCard
            pokemon={item}
            onPress={() => navigation.navigate('PokemonDetail', { name: item.name, region })}
          />
        )}
      />
    </View>
  );
};

export default PokemonListScreen;