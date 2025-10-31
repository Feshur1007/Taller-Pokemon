import React from 'react';
import { TextInput, View } from 'react-native';

interface Props {
  value: string;
  onChange: (text: string) => void;
}

const SearchBar: React.FC<Props> = ({ value, onChange }) => (
  <View style={{ margin: 8 }}>
    <TextInput
      placeholder="Buscar Pokémon por nombre"
      value={value}
      onChangeText={onChange}
      style={{ borderWidth: 1, borderRadius: 8, padding: 8 }}
    />
  </View>
);

export default SearchBar;