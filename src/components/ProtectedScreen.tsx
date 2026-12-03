import type { User } from "@supabase/supabase-js";
import { StyleSheet, Text, View } from "react-native";

type ProtectedScreenProps = {
  user: User;
};

export default function ProtectedScreen({ user }: ProtectedScreenProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Protected Screen</Text>
      <Text style={styles.email}>{user.email}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 24,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#172B4D",
  },
  email: {
    fontSize: 15,
    color: "#667085",
  },
});
