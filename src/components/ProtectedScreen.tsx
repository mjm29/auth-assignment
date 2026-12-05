import type { User } from "@supabase/supabase-js";
import { StyleSheet, Text, View, Pressable, Alert } from "react-native";
import {supabase} from "../utils/supabase";

type ProtectedScreenProps = {
  user: User;
};

export default function ProtectedScreen({ user }: ProtectedScreenProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Protected Screen</Text>
      <Text style={styles.email}>{user.email}</Text>
      <Pressable onPress={async () => {const {error} = await supabase.auth.signOut(); if (error) {Alert.alert("Failed to Sign Out", error.message);}}}>
        <Text style={styles.signOut}>Sign Out</Text>
      </Pressable>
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
  signOut: {
    backgroundColor: "#DC2626", //red to signal destructive
    color: "white",
    fontWeight: "700",
    marginTop: 10,
    padding: 12,
    borderRadius: 10, //rounded corners
  },
});
