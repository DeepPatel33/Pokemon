import { StyleSheet, Text, View, Image, Pressable } from "react-native";

function getColor(type) {
  if (type === "fire") return "#ffd8d0";
  if (type === "water") return "#d4e7ff";
  if (type === "electric") return "#fff6c4";
  if (type === "grass") return "#d9f5d6";
  return "#f2f2f2";
}

export default function PokemonCard({ id, name, image, type, onPress }) {
  return (
    <Pressable
      style={[styles.card, { backgroundColor: getColor(type) }]}
      onPress={onPress}
    >
      <Image source={{ uri: image }} style={styles.image} />
      <View>
        <Text style={styles.id}>#{id}</Text>
        <Text style={styles.name}>{name}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    margin: 8,
    borderRadius: 8,
  },
  image: {
    width: 60,
    height: 60,
    marginRight: 10,
  },
  id: {
    fontSize: 12,
    color: "#555",
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
  },
});
