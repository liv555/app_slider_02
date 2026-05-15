import React, { useState } from 'react';
import { View, ScrollView } from 'react-native';
import { globalStyles } from './styles';
import Header from './components/Header';
import Footer from './components/Footer';
import Content from './components/Content';

export default function App() {
  const [nome, setNome] = useState('');
  const [filmeAtual, setFilmeAtual] = useState('Matrix');
  const [nota, setNota] = useState(5);
  const [comentario, setComentario] = useState('');
  const [avaliacoes, setAvaliacoes] = useState([]);

  const filmes = ['Matrix', 'Vingadores', 'Batman', 'Homem-Aranha', 'Interestelar'];

  const handleAvaliar = () => {
    if (nome.trim() === '' || comentario.trim() === '') {
      alert('Por favor, preencha o nome e o comentário');
      return;
    }

    const novaAvaliacao = {
      id: Date.now(),
      nome: nome,
      filme: filmeAtual,
      nota: nota,
      comentario: comentario,
    };

    setAvaliacoes([novaAvaliacao, ...avaliacoes]);
    setNome('');
    setFilmeAtual('Matrix');
    setNota(5);
    setComentario('');
  };

  return (
    <View style={globalStyles.container}>
      <Header />
      <ScrollView contentContainerStyle={globalStyles.scrollViewContent}>
        <Content
          nome={nome}
          setNome={setNome}
          filmeAtual={filmeAtual}
          setFilmeAtual={setFilmeAtual}
          nota={nota}
          setNota={setNota}
          comentario={comentario}
          setComentario={setComentario}
          avaliacoes={avaliacoes}
          handleAvaliar={handleAvaliar}
          filmes={filmes}
        />
      </ScrollView>
      <Footer />
    </View>
  );
}
