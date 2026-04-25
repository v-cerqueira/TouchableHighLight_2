import { Text, View } from 'react-native';
import estilos from '../estilos';

export default function Rodape() {
  return (
    <View style={estilos.rodape}>
      <Text style={estilos.rodapeTexto}>Vinicius Cerqueira Silva</Text>
      <Text style={estilos.rodapeTexto}>{'24/04/2026'}</Text>
    </View>
  );
}
