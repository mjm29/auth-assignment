import { useEffect, useState } from "react";

// StatusBar controls the top status bar; StyleSheet creates the style object below
import { StatusBar, StyleSheet, ActivityIndicator } from "react-native";

// Provides safe-area insets so content avoids notches/home indicators
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

// Session type describes the Supabase auth session (user + tokens)
import type { Session } from "@supabase/supabase-js";
import AuthForm from "../components/AuthForm";
import ProtectedScreen from "../components/ProtectedScreen";
import { supabase } from "../utils/supabase";

export default function Index() {
  // Holds the current Supabase session; null = not signed in
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);


  // Sets up auth state tracking once on mount
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    });
    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, nextSession) => setSession(nextSession),
    );

    return () => listener.subscription.unsubscribe();
  }, []);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" />

        {/*When app first opens it loads because loading state starts as true*/}
        {loading ? (
          <ActivityIndicator size="large" color="blue"/>
        ) : 
            // If a user is signed in show the protected screen, otherwise the auth form
              session?.user ? (
              <ProtectedScreen user={session.user} /> 
        ) : (
              <AuthForm />
          
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, // Fill the entire screen
    backgroundColor: "#F3F4F6", // Light gray background
    alignItems: "center", // Center children horizontally
    justifyContent: "center", // Center children vertically
  },
});
