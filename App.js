import { useState } from 'react';
import { SafeAreaView, StatusBar, View } from 'react-native';
import Cabecalho from './componentes/Cabecalho';
import Conteudo from './componentes/Corpo';
import Rodape from './componentes/Rodape';
import estilos from './estilos';

export default function App() {
  const [corFundo, setCorFundo] = useState('#ffffff');
  const [texto, setTexto] = useState(
    'Clique no Botão para trocar a cor de fundo da tela!'
  );
  const [mostrarExtra, setMostrarExtra] = useState(false);

  function alternarConteudo() {
    if (corFundo === '#ffffff') {
      setCorFundo('#808080');
      setTexto(
        'A cor do fundo do Componente Conteudo foi trocada para cinza. Clique novamente para voltar ao estado inicial.'
      );
      setMostrarExtra(true);
    } else {
      setCorFundo('#ffffff');
      setTexto('Clique no Botão para trocar a cor de fundo da tela!');
      setMostrarExtra(false);
    }
  }

  return (
    <SafeAreaView style={estilos.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      <View style={estilos.container}>
        <Cabecalho />
        <Conteudo
          corFundo={corFundo}
          texto={texto}
          mostrarExtra={mostrarExtra}
          onPress={alternarConteudo}
        />
        <Rodape />
      </View>
    </SafeAreaView>
  );
}
