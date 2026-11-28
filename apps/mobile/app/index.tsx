import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import { colors } from "@plasticos/theme";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Plásticos</Text>
      <Text style={styles.subtitle}>App móvil lista para empezar.</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    padding: 24,
    backgroundColor: colors.background.canvas,
  },
  title: { fontSize: 28, fontWeight: "700", color: colors.text.primary },
  subtitle: { fontSize: 16, color: colors.text.secondary },
});
