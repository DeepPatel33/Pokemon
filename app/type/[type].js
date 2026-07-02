import { useState, useEffect } from "react";
import { StyleSheet, View, FlatList, ActivityIndicator } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import PokemonCard from "../../components/PokemonCard";

export default function TypeList() {
  const { type } = useLocalSearchParams();
  const router = useRouter();

  const [pokemon, setPokemon] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getData() {
      const res = await fetch("https://pokeapi.co/api/v2/type/" + type);
      const data = await res.json();

      const list = data.pokemon.slice(0, 20).map((item) => {
        const parts = item.pokemon.url.split("/");
        const id = parts[parts.length - 2];
        return {
          id: id,
          name: item.pokemon.name,
          image:
            "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/" +
            id +
            ".png",
          type: type,
        };
      });

      setPokemon(list);
      setLoading(false);
    }

    getData();
  }, [type]);

  function openDetail(id) {
    router.push("/pokemon/" + id);
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#DC0A2D" />
      </View>
    );
  }

  return (
    <FlatList
      data={pokemon}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <PokemonCard
          id={item.id}
          name={item.name}
          image={item.image}
          type={item.type}
          onPress={() => openDetail(item.id)}
        />
      )}
    />
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
