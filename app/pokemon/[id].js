import { useState, useEffect } from "react";
import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { useLocalSearchParams } from "expo-router";

// Detail Screen. It makes its own API request using the id.
export default function Detail() {
  const { id } = useLocalSearchParams();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Get the full details for this Pokemon by its id.
  useEffect(() => {
    async function getDetail() {
      const res = await fetch("https://pokeapi.co/api/v2/pokemon/" + id);
      const json = await res.json();
      setData(json);
      setLoading(false);
    }

    getDetail();
  }, [id]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#DC0A2D" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Image
        source={{ uri: data.sprites.front_default }}
        style={styles.image}
      />
      <Text style={styles.name}>{data.name}</Text>
      <Text style={styles.id}>#{data.id}</Text>

      <Text style={styles.label}>Type</Text>
      {data.types.map((t) => (
        <Text key={t.type.name} style={styles.text}>
          {t.type.name}
        </Text>
      ))}

      <Text style={styles.label}>Height</Text>
      <Text style={styles.text}>{data.height}</Text>

      <Text style={styles.label}>Weight</Text>
      <Text style={styles.text}>{data.weight}</Text>

      <Text style={styles.label}>Abilities</Text>
      {data.abilities.map((a) => (
        <Text key={a.ability.name} style={styles.text}>
          {a.ability.name}
        </Text>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    width: 150,
    height: 150,
    alignSelf: "center",
  },
  name: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
  },
  id: {
    fontSize: 14,
    color: "#555",
    textAlign: "center",
    marginBottom: 10,
  },
  label: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 12,
  },
  text: {
    fontSize: 16,
  },
});
