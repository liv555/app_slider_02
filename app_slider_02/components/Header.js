import React from 'react';
import { View, Text } from 'react-native';
import { headerStyles } from '../styles';

export default function Header() {
  return (
    <View style={headerStyles.header}>
      <Text style={headerStyles.titulo}>Avaliação de Filmes</Text>
    </View>
  );
}
