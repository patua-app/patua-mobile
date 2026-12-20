import { StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Patuá</Text>
      <Text style={styles.subtitle}>
        Saúde, histórico, adoção, venda regularizada e cruzamento responsável.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    backgroundColor: "#fafaf9",
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#1c1917",
  },
  subtitle: {
    marginTop: 8,
    fontSize: 15,
    textAlign: "center",
    color: "#57534e",
  },
});
