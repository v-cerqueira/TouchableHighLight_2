import { Image, Text, View } from 'react-native';
import estilos from '../estilos';

export default function Cabecalho() {
  return (
    <View style={estilos.cabecalho}>
      <Text style={estilos.cabecalhoTitulo}>DSV - MOBILE</Text>
      <Image
        source={{
          uri: 'https://cdn-icons-png.flaticon.com/512/1048/1048949.png',
        }}
        style={estilos.imagemCabecalho}
        resizeMode="contain"
      />
    </View>
  );
}
