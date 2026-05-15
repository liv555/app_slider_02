import React from 'react';
import { View, Text } from 'react-native';
import { footerStyles } from '../styles';

export default function Footer() {
  return (
    <View style={footerStyles.footer}>
      <Text style={footerStyles.footerText}>© 2026 Avaliação de Filmes</Text>
    </View>
  );
}
