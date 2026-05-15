import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Platform,
  Picker,
} from 'react-native';
import Slider from '@react-native-community/slider';
import { contentStyles } from '../styles';

export default function Content({
  nome,
  setNome,
  filmeAtual,
  setFilmeAtual,
  nota,
  setNota,
  comentario,
  setComentario,
  avaliacoes,
  handleAvaliar,
  filmes,
}) {
  const renderStarIcon = () => {
    return <Text style={contentStyles.starIcon}>⭐</Text>;
  };

  return (
    <View style={contentStyles.content}>
      <Text style={contentStyles.titulo}>Avalie um Filme</Text>

      {/* Input de Nome */}
      <TextInput
        style={contentStyles.input}
        placeholder="Nome"
        value={nome}
        onChangeText={setNome}
        placeholderTextColor="#666"
      />

      {/* Seletor de Filme */}
      <Text style={contentStyles.label}>Escolha o filme:</Text>
      {Platform.OS === 'web' ? (
        <select
          style={contentStyles.select}
          value={filmeAtual}
          onChange={(e) => setFilmeAtual(e.target.value)}
        >
          {filmes.map((filme) => (
            <option key={filme} value={filme}>
              {filme}
            </option>
          ))}
        </select>
      ) : (
        <View style={contentStyles.pickerContainer}>
          <Picker
            selectedValue={filmeAtual}
            style={contentStyles.picker}
            onValueChange={(itemValue) => setFilmeAtual(itemValue)}
          >
            {filmes.map((filme) => (
              <Picker.Item key={filme} label={filme} value={filme} />
            ))}
          </Picker>
        </View>
      )}

      {/* Ícone de Estrela */}
      <View style={contentStyles.starContainer}>{renderStarIcon()}</View>

      {/* Slider de Nota */}
      <Text style={contentStyles.notaLabel}>Nota: {nota.toFixed(1)}</Text>
      <Slider
        style={contentStyles.slider}
        minimumValue={0}
        maximumValue={10}
        value={nota}
        onValueChange={setNota}
        step={0.1}
        minimumTrackTintColor="#BA7517"
        maximumTrackTintColor="#D3D1C7"
        thumbTintColor="#854F0B"
      />

      {/* Input de Comentário */}
      <TextInput
        style={[contentStyles.input, contentStyles.textArea]}
        placeholder="Muito Bom"
        value={comentario}
        onChangeText={setComentario}
        multiline={true}
        numberOfLines={4}
        placeholderTextColor="#666"
      />

      {/* Botão Avaliar */}
      <TouchableOpacity style={contentStyles.botaoAvaliar} onPress={handleAvaliar}>
        <Text style={contentStyles.botaoTexto}>Avaliar</Text>
      </TouchableOpacity>

      {/* Histórico de Avaliações */}
      {avaliacoes.length > 0 && (
        <View style={contentStyles.historicoContainer}>
          <Text style={contentStyles.historicoTitulo}>Avaliações:</Text>
          {avaliacoes.map((avaliacao) => (
            <View key={avaliacao.id} style={contentStyles.avaliacaoItem}>
              <Text style={contentStyles.avaliacaoTexto}>
                Nome: {avaliacao.nome}
              </Text>
              <Text style={contentStyles.avaliacaoTexto}>
                Filme: {avaliacao.filme}
              </Text>
              <Text style={contentStyles.avaliacaoTexto}>
                Nota: {avaliacao.nota.toFixed(1)}
              </Text>
              <Text style={contentStyles.avaliacaoTexto}>
                Comentário: {avaliacao.comentario}
              </Text>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}
