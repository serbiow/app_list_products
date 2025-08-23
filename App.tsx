import { StatusBar } from 'expo-status-bar';
import { useState, useEffect } from 'react';
import { StyleSheet, Text, ScrollView, View, Image } from 'react-native';

// const listProducts = [
//   { id: 1, preco: 10, nome: 'Arroz' },
//   { id: 2, preco: 8, nome: 'Feijão' },
//   { id: 3, preco: 5, nome: 'Macarrão' },
//   { id: 4, preco: 15, nome: 'Carne' },
//   { id: 5, preco: 7, nome: 'Frango' },
//   { id: 6, preco: 4, nome: 'Ovo' }
// ];

interface Produto {
  id: number;
  title: string;
  price: number;
  image: string;
};

export default function App() {
  const [listProducts, setListProducts] = useState<Produto[]>([]);

  useEffect(() => {
    async function carregarProdutos() {
      try {
        const response = await fetch('https://fakestoreapi.com/products');
        const data = await response.json();
        setListProducts(data);
      } catch (error) {
        console.error('Erro ao carregar produtos:', error);
      }
    }
    carregarProdutos();
  }, []);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 84 }}
    >
      <Text style={styles.title}>Lista de Produtos</Text>
      {listProducts.map((prod) => (
        <View style={styles.listContainer} key={prod.id}>
          <Text style={styles.productItem}>
            {prod.title} {'\n'} <Text style={styles.greenBold}>R$ {prod.price}</Text>
          </Text>
          <Image
            source={{ uri: prod.image }}
            style={{ width: 150, height: 150, marginBottom: 24 }}
            resizeMode="contain"
          />
        </View>
      ))}
      <StatusBar style="auto" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ade6ab',
    paddingTop: 48,
  },
  listContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    width: 300,
    alignSelf: 'center',
    borderRadius: 16,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#226622',
    marginBottom: 32,
    letterSpacing: 1,
    justifyContent: 'center',
    textAlign: 'center',
  },
  productItem: {
    fontSize: 22,
    color: '#333',
    paddingVertical: 10,
    paddingHorizontal: 32,
    borderRadius: 16,
    marginBottom: 16,
    textAlign: 'center',
    width: 220,
  },
  greenBold: {
    color: '#226622',
    fontWeight: 'bold',
    fontSize: 18,
  }
});
