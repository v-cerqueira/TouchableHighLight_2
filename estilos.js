import { StyleSheet } from 'react-native';

const estilos = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  cabecalho: {
    flex: 4,
    backgroundColor: '#ffffff',
    paddingTop: 40,
    paddingBottom: 24,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cabecalhoTitulo: {
    color: '#000000',
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 24,
  },
  imagemCabecalho: {
    width: 210,
    height: 120,
  },
  corpo: {
    flex: 6,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 28,
    paddingHorizontal: 24,
  },
  titulo: {
    fontSize: 28,
    fontWeight: '400',
    color: '#8b0000',
    textAlign: 'center',
    marginBottom: 28,
  },
  enunciado: {
    width: '100%',
    maxWidth: 320,
    fontSize: 16,
    color: '#000000',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 36,
  },
  botao: {
    minWidth: 140,
    paddingVertical: 16,
    paddingHorizontal: 24,
    backgroundColor: '#8b0000',
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 28,
  },
  textoBotao: {
    fontSize: 15,
    fontWeight: '700',
    color: '#ffffff',
  },
  descricao: {
    minHeight: 24,
    fontSize: 16,
    color: '#000000',
    textAlign: 'center',
    lineHeight: 24,
    width: '100%',
    maxWidth: 320,
  },
  rodape: {
    paddingVertical: 24,
    paddingHorizontal: 36,
    backgroundColor: '#ffffff',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rodapeTexto: {
    color: '#000000',
    fontSize: 18,
  },
});

export default estilos;
