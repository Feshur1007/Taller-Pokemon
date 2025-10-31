import React, { useContext } from 'react';
import { View, Text, Image, TouchableOpacity, Button } from 'react-native';
import { FavoritePokemon, FavoritesContext } from '../contexts/FavoritesContext';

interface Props {
  pokemon: FavoritePokemon;
  onPress: () => void;
}

const PokemonCard: React.FC<Props> = ({ pokemon, onPress }) => {
  const { favorites, addFavorite, removeFavorite } = useContext(FavoritesContext);
  const isFav = favorites.some(fav => fav.name === pokemon.name);

  return (
    <TouchableOpacity onPress={onPress}>
      <View style={{ flexDirection: 'row', alignItems: 'center', margin: 8, padding: 8, borderWidth: 1, borderRadius: 6 }}>
        {pokemon.image && (
          <Image source={{ uri: pokemon.image }} style={{ width: 56, height: 56 }} />
        )}
        <Text style={{ marginLeft: 10 }}>{pokemon.name}</Text>
        <Button
          title={isFav ? "Quitar" : "Favorito"}
          onPress={() => isFav ? removeFavorite(pokemon.name) : addFavorite(pokemon)}
        />
      </View>
    </TouchableOpacity>
  );
};

export default PokemonCard;