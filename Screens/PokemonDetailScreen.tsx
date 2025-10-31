import React, { useState, useEffect, useContext } from 'react';
import { View, Text, Image, ScrollView, Button, TouchableOpacity } from 'react-native';
import { getPokemonDetail } from '../utils/api';
import { FavoritesContext } from '../contexts/FavoritesContext';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type NavigationProp = StackNavigationProp<RootStackParamList, 'PokemonDetail'>;

interface Props {
  navigation: NavigationProp;
  route: { params: { name: string; region: string } };
}

const PokemonDetailScreen: React.FC<Props> = ({ route, navigation }) => {
  const { name, region } = route.params;
  const [pokemon, setPokemon] = useState<any>(null);
  const [description, setDescription] = useState('');
  const [evolutions, setEvolutions] = useState<string[]>([]);
  const { favorites, addFavorite, removeFavorite } = useContext(FavoritesContext);

  useEffect(() => {
    getPokemonDetail(name).then(setPokemon);
    // Extraer descripción y cadena de evolución
    fetch(`https://pokeapi.co/api/v2/pokemon-species/${name}/`)
      .then(res => res.json())
      .then(species => {
        // Descripción
        const flavor = species.flavor_text_entries.find((f: any) => f.language.name === 'es') || species.flavor_text_entries[0];
        setDescription(flavor ? flavor.flavor_text : '');
        // Cadena de evolución
        const evoUrl: string = species.evolution_chain.url;
        const evoId = evoUrl.split("/").reverse()[1];
        fetch(`https://pokeapi.co/api/v2/evolution-chain/${evoId}/`)
          .then(res => res.json())
          .then(chain => {
            let evoList: string[] = [];
            let node = chain.chain;
            while (node) {
              evoList.push(node.species.name);
              node = node.evolves_to[0];
            }
            setEvolutions(evoList);
          });
      });
  }, [name]);

  if (!pokemon) return <Text>Cargando...</Text>;

  const isFav = favorites.some(fav => fav.name === name);

  return (
    <ScrollView>
      <Text style={{ fontSize: 24 }}>{pokemon.name}</Text>
      <Image source={{ uri: pokemon.sprites.front_default }} style={{ width: 120, height: 120 }} />
      <Image source={{ uri: pokemon.sprites.front_shiny }} style={{ width: 120, height: 120 }} />
      <Text>Tipos: {pokemon.types.map((t: any) => t.type.name).join(', ')}</Text>
      <Text>Región: {region}</Text>
      <Button title={isFav ? "Quitar de favoritos" : "Agregar a favoritos"} onPress={() => isFav ? removeFavorite(name) : addFavorite({ name, image: pokemon.sprites.front_default, types: pokemon.types.map((t: any) => t.type.name) })} />
      <Text>Descripción:</Text>
      <Text>{description}</Text>
      <Text>Ataques:</Text>
      {pokemon.moves.slice(0, 10).map((m: any) => <Text key={m.move.name}>{m.move.name}</Text>)}
      <Text>Evoluciones:</Text>
      {evolutions.map(evo => (
        <TouchableOpacity key={evo} onPress={() => navigation.push('PokemonDetail', { name: evo, region })}>
          <Text style={{ color: 'blue', textDecorationLine: 'underline' }}>{evo}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

export default PokemonDetailScreen;