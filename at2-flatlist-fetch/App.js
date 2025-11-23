import React, { useEffect, useState } from "react";
import { 
  View, 
  Text, 
  FlatList, 
  Image, 
  StyleSheet, 
  ActivityIndicator 
} from "react-native";

export default function App() {
  const [produtos, setProdutos] = useState([]);
  const [loading, setLoading] = useState(true);

  async function fetchProdutos() {
    try {
      const response = await fetch("https://fakestoreapi.com/products");
      const data = await response.json();
      setProdutos(data);
    } catch (error) {
      console.log("Erro ao carregar API:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchProdutos();
  }, []);

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.imagem} />

      <Text style={styles.titulo} numberOfLines={2}>
        {item.title}
      </Text>

      <Text style={styles.preco}>R$ {item.price}</Text>

      <Text style={styles.descricao} numberOfLines={2}>
        {item.description}
      </Text>

      <Text style={styles.categoria}>
        Categoria: {item.category}
      </Text>

      <Text style={styles.avaliacao}>
        {item.rating.rate} ({item.rating.count} avaliações)
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {loading ? (
        <ActivityIndicator size="large" />
      ) : (
        <FlatList
          data={produtos}
          renderItem={renderItem}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#e7eeacff",
    paddingTop: 30,
  },

  card: {
    backgroundColor: "#FFF",
    marginHorizontal: 15,
    marginVertical: 10,
    padding: 15,
    borderRadius: 12,
  },

  imagem: {
    width: "100%",
    height: 200,
    resizeMode: "contain",
    marginBottom: 10,
  },

  titulo: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 6,
    color: "#2A2A2A",
  },

  preco: {
    fontSize: 16,
    color: "#008080",
    fontWeight: "600",
    marginBottom: 6,
  },

  descricao: {
    fontSize: 14,
    color: "#555",
    marginBottom: 6,
  },

  categoria: {
    fontSize: 14,
    fontStyle: "italic",
    marginBottom: 8,
    color: "#333",
  },

  avaliacao: {
    fontSize: 15,
    fontWeight: "600",
    color: "#E8A317",
  },
});
