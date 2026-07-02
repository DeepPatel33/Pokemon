import { useState, useEffect } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  FlatList,
  Pressable,
  ActivityIndicator,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import PokemonCard from "../components/PokemonCard";

export default function Search() {
  const router = useRouter();
  const params = useLocalSearchParams();

  const [name, setName] = useState(params.q ? params.q : "");
  const [result, setResult] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function searchPokemon() {
    if (name === "") {
      setMessage("Please type a name.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const res = await fetch(
        "https://pokeapi.co/api/v2/pokemon/" + name.toLowerCase(),
      );

      if (!res.ok) {
        setResult([]);
        setMessage("No Pokemon found.");
        setLoading(false);
        return;
      }

      const data = await res.json();
      const found = {
        id: String(data.id),
        name: data.name,
        image: data.sprites.front_default,
        type: data.types[0].type.name,
      };
      setResult([found]);
    } catch (error) {
      setMessage("Something went wrong.");
    }

    setLoading(false);
  }

  useEffect(() => {
    if (params.q) {
      searchPokemon();
    }
  }, []);

  function openDetail(id) {
    router.push("/pokemon/" + id);
  }

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Search Pokemon by name"
        value={name}
        onChangeText={setName}
        autoCapitalize="none"
      />
      <Pressable style={styles.button} onPress={searchPokemon}>
        <Text style={styles.buttonText}>Search</Text>
      </Pressable>

      {loading && <ActivityIndicator size="large" color="#DC0A2D" />}

      {message !== "" && <Text style={styles.message}>{message}</Text>}

      <FlatList
        data={result}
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
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    padding: 10,
    marginBottom: 10,
  },
  button: {
    backgroundColor: "#DC0A2D",
    padding: 12,
    borderRadius: 6,
    marginBottom: 10,
  },
  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },
  message: {
    textAlign: "center",
    color: "#555",
    marginTop: 10,
  },
});
