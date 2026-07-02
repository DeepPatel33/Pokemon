import { useState } from "react";
import { StyleSheet, Text, View, TextInput, Pressable } from "react-native";
import { useRouter } from "expo-router";

const types = ["fire", "water", "electric", "grass"];

export default function Home() {
  const router = useRouter();
  const [search, setSearch] = useState("");

  function goToSearch() {
    router.push({ pathname: "/search", params: { q: search } });
  }

  function goToType(type) {
    router.push("/type/" + type);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pokemon Encyclopedia</Text>

      <TextInput
        style={styles.input}
        placeholder="Search Pokemon"
        value={search}
        onChangeText={setSearch}
        autoCapitalize="none"
      />
      <Pressable style={styles.button} onPress={goToSearch}>
        <Text style={styles.buttonText}>Search by Name</Text>
      </Pressable>

      <Text style={styles.subtitle}>Select a Pokemon type</Text>
      {types.map((type) => (
        <Pressable
          key={type}
          style={styles.typeButton}
          onPress={() => goToType(type)}
        >
          <Text style={styles.typeText}>{type}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
    textAlign: "center",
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
    marginBottom: 20,
  },
  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },
  subtitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  typeButton: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    borderRadius: 6,
    marginBottom: 8,
  },
  typeText: {
    fontSize: 16,
  },
});
