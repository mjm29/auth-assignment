import type { User } from "@supabase/supabase-js";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { supabase } from "../lib/supabase";

type ProtectedScreenProps = {
  user: User;
};

export default function ProtectedScreen({ user }: ProtectedScreenProps) {
  const fullName = user.user_metadata?.full_name;

  // Signing out clears the session, so index.tsx shows the auth form again
  const handleSignOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      Alert.alert("Sign Out Failed", error.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Protected Screen</Text>
      {fullName ? <Text style={styles.welcome}>Welcome, {fullName}!</Text> : null}
      <Text style={styles.email}>{user.email}</Text>
      <TouchableOpacity style={styles.button} onPress={handleSignOut}>
        <Text style={styles.buttonText}>Sign Out</Text>
      </TouchableOpacity>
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
  welcome: {
    fontSize: 17,
    color: "#172B4D",
  },
  email: {
    fontSize: 15,
    color: "#667085",
  },
  button: {
    marginTop: 16,
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 8,
    backgroundColor: "#172B4D",
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});
