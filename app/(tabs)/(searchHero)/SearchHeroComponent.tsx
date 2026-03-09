import React, { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View, FlatList, Image, ActivityIndicator, Keyboard } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import axios from "axios";


export default function SearchHeroComponent() {
  const [searchText, setSearchText] = useState("");
  const [heroes, setHeroes] = useState<any>([]);
  const [loading, setLoading] = useState(false);


  const API_URL = process.env.EXPO_PUBLIC_API_URL;
  const TOKEN = "9861021b1029e80c1e5869e301e690a3";

  const searchHero = async () => {
    if (!searchText.trim()) return;

    setLoading(true);
    Keyboard.dismiss();

    try {
      const response = await axios.get(`${API_URL}/api.php/${TOKEN}/search/${searchText}`);

      if (response.data.response === "success") {
        setHeroes(response.data.results);
      } else {
        setHeroes([]);
        alert(`No hay resultados para el heroe ${searchText}`);
      }
    } catch (error) {
      console.error("Error en la petición:", error);
      alert("Hubo un problema al conectar con el servidor.");
    } finally {
      setLoading(false);
    }
  };


  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TextInput
          placeholder="Buscar Heroe"
          style={styles.searchBox}
          value={searchText}
          onChangeText={setSearchText}
          autoCorrect={false}
        />
        <Pressable
          style={({ pressed }) => [styles.boton, { opacity: pressed ? 0.8 : 1 }]}
          onPress={searchHero}
        >
          <Text style={styles.textBoton}>BUSCAR</Text>
        </Pressable>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="purple" style={{ marginTop: 50 }} />
      ) : (
        <FlatList
          data={heroes}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Image source= {require ("../../../assets/images/Hulk.jpg")} style={styles.image} />
              <View style={styles.info}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.publisher}>{item.biography.publisher}</Text>
              </View>
            </View>
          )}
          ListEmptyComponent={
            !loading && <Text style={styles.vacio}>Busca tu heroe favoritoo</Text>
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff'
  },
  header: {
    padding: 20,
    borderBottomWidth: 1,
    borderColor: '#eee'
  },
  searchBox: {
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderWidth: 1.5,
    borderColor: 'purple',
    borderRadius: 10,
    marginBottom: 10,
    fontSize: 16,
  },

  boton: {
    backgroundColor: 'purple',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },

  textBoton: {
    color: 'white',
    fontWeight: '900',
    letterSpacing: 1
  },

  card: {
    flexDirection: 'row',
    margin: 10,
    backgroundColor: '#f9f9f9',
    borderRadius: 15,
    overflow: 'hidden',
    elevation: 3,
  },

  image: {
    width: 80,
    height: 80,
  },
  info: {
    padding: 12,
    justifyContent: 'center'
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold'
  },
  publisher: {
    color: '#888',
    fontStyle: 'italic'
  },
  vacio: {
    textAlign: 'center',
    marginTop: 40,
    color: '#aaa'
  }
});