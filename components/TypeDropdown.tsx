import React from 'react';
import { View } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { Type } from '../utils/api';

interface Props {
  types: Type[];
  selected: string;
  onSelect: (type: string) => void;
}

const TypeDropdown: React.FC<Props> = ({ types, selected, onSelect }) => (
  <View style={{ margin: 8 }}>
    <Picker selectedValue={selected} onValueChange={onSelect}>
      <Picker.Item label="Todos los tipos" value="" />
      {types.map(type => (
        <Picker.Item key={type.name} label={type.name} value={type.name} />
      ))}
    </Picker>
  </View>
);

export default TypeDropdown;