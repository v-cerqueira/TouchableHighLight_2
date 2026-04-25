import { Text, TouchableHighlight, View } from 'react-native';
import estilos from '../estilos';

export default function Conteudo({ corFundo, texto, mostrarExtra, onPress }) {
  return (
    <View style={[estilos.corpo, { backgroundColor: corFundo }]}>
      <Text style={estilos.titulo}>UseState</Text>
      <Text style={estilos.enunciado}>{texto}</Text>

      <TouchableHighlight onPress={onPress} style={estilos.botao} underlayColor="#700000">
        <Text style={estilos.textoBotao}>CLIQUE AQUI</Text>
      </TouchableHighlight>

      {mostrarExtra ? (
        <Text style={estilos.descricao}>Texto inserido em tempo real</Text>
      ) : null}
    </View>
  );
}
