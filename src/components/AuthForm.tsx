import { globalStyles } from "@/styles/globalStyles";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
    ActivityIndicator
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
    signInSchema,
    signUpSchema,
    type SignUpForm,
} from "../schema/formSchema";
import { supabase } from "../utils/supabase";

type AuthMode = "sign-in" | "sign-up";
type CombinedAuthForm = SignUpForm;

const EMPTY_VALUES: CombinedAuthForm = {
  fullName: "",
  email: "",
  password: "",
  confirmPassword: "",
};

export default function AuthForm() {
  const [mode, setMode] = useState<AuthMode>("sign-in");
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const isSignUp = mode === "sign-up";

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CombinedAuthForm>({
    resolver: zodResolver(isSignUp ? signUpSchema : signInSchema) as never,
    defaultValues: EMPTY_VALUES,
    mode: "onBlur",
  });

  useEffect(() => {
    reset(EMPTY_VALUES);
    setFocusedField(null);
  }, [isSignUp, reset]);

  const hasErrors = Object.keys(errors).length > 0;

  const onSubmit = async (data: CombinedAuthForm) => {
    setSubmitting(true);

    try{
      if (isSignUp) {
        const { data: authData, error } = await supabase.auth.signUp({
          email: data.email.trim(),
          password: data.password,
          options: {
            data: {
              full_name: data.fullName.trim(),
            },
          },
        });

        if (error) {
          Alert.alert("Sign Up Failed", error.message);
          return;
        }

        if (!authData.session) {
          Alert.alert(
            "Confirm your email",
            "Check your inbox to verify your account, then sign in.",
          );
          setMode("sign-in");
        }
        // If email confirmation is disabled in Supabase, authData.session is
        // returned immediately and AuthContext updates session automatically.
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: data.email.trim(),
          password: data.password,
        });

        if (error) {
          Alert.alert("Sign In Failed", error.message);
        }
      }
  } catch(error) {
    // Show a native alert with the real error message when possible.
    // The `instanceof Error` check guards against non-Error throws.
    Alert.alert(
      "Something went wrong",
      error instanceof Error ? error.message : "Please try again",
    );
  } finally {
      // Whatever happened (success or failure), release the button lock.
      setSubmitting(false);
  }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["bottom"]}>
      <KeyboardAvoidingView
        style={styles.keyboardAvoidingView}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={globalStyles.formContainer}>
            {isSignUp && <Text style={styles.eyebrow}>GET STARTED</Text>}
            <Text style={styles.title}>
              {isSignUp ? "Create your account" : "Sign In"}
            </Text>
            {isSignUp && (
              <Text style={styles.subtitle}>
                Enter your details below to get started.
              </Text>
            )}

            {isSignUp && (
              <View style={globalStyles.fieldContainer}>
                <Text style={globalStyles.label}>Full name</Text>
                <Controller
                  control={control}
                  name="fullName"
                  render={({ field: { onChange, onBlur, value } }) => (
                    <TextInput
                      style={[
                        globalStyles.inputField,
                        focusedField === "fullName" &&
                          globalStyles.inputFieldFocused,
                        errors.fullName && globalStyles.error,
                      ]}
                      placeholder="Jane Smith"
                      placeholderTextColor="#8A94A6"
                      value={value}
                      onChangeText={onChange}
                      onFocus={() => setFocusedField("fullName")}
                      onBlur={onBlur}
                      autoCapitalize="words"
                      autoComplete="name"
                      textContentType="name"
                      returnKeyType="next"
                      accessibilityLabel="Full name"
                    />
                  )}
                />
                {errors.fullName && (
                  <Text style={globalStyles.errorText}>
                    {errors.fullName.message}
                  </Text>
                )}
              </View>
            )}

            <View style={globalStyles.fieldContainer}>
              <Text style={globalStyles.label}>
                {isSignUp ? "Email address" : "Email"}
              </Text>
              <Controller
                control={control}
                name="email"
                render={({ field: { onChange, onBlur, value } }) => (
                  <TextInput
                    style={[
                      globalStyles.inputField,
                      focusedField === "email" &&
                        globalStyles.inputFieldFocused,
                      errors.email && globalStyles.error,
                    ]}
                    placeholder={
                      isSignUp ? "jane@example.com" : "example@gmail.com"
                    }
                    placeholderTextColor="#8A94A6"
                    value={value}
                    onChangeText={onChange}
                    onFocus={() => setFocusedField("email")}
                    onBlur={onBlur}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoComplete="email"
                    textContentType="emailAddress"
                    returnKeyType="next"
                    accessibilityLabel="Email address"
                  />
                )}
              />
              {errors.email && (
                <Text style={globalStyles.errorText}>
                  {errors.email.message}
                </Text>
              )}
            </View>

            <View style={globalStyles.fieldContainer}>
              <Text style={globalStyles.label}>Password</Text>
              <Controller
                control={control}
                name="password"
                render={({ field: { onChange, onBlur, value } }) => (
                  <TextInput
                    style={[
                      globalStyles.inputField,
                      focusedField === "password" &&
                        globalStyles.inputFieldFocused,
                      errors.password && globalStyles.error,
                    ]}
                    placeholder={isSignUp ? "Create a password" : "password"}
                    placeholderTextColor="#8A94A6"
                    value={value}
                    onChangeText={onChange}
                    onFocus={() => setFocusedField("password")}
                    onBlur={onBlur}
                    secureTextEntry
                    autoCapitalize="none"
                    autoComplete={
                      isSignUp ? "new-password" : "current-password"
                    }
                    textContentType={isSignUp ? "newPassword" : "password"}
                    returnKeyType={isSignUp ? "next" : "done"}
                    onSubmitEditing={
                      !isSignUp ? () => handleSubmit(onSubmit)() : undefined
                    }
                    accessibilityLabel="Password"
                  />
                )}
              />
              {errors.password ? (
                <Text style={globalStyles.errorText}>
                  {errors.password.message}
                </Text>
              ) : (
                isSignUp && (
                  <Text style={styles.helperText}>
                    8+ characters with uppercase, lowercase, a number, and a
                    special character.
                  </Text>
                )
              )}
            </View>

            {isSignUp && (
              <View style={globalStyles.fieldContainer}>
                <Text style={globalStyles.label}>Confirm password</Text>
                <Controller
                  control={control}
                  name="confirmPassword"
                  render={({ field: { onChange, onBlur, value } }) => (
                    <TextInput
                      style={[
                        globalStyles.inputField,
                        focusedField === "confirmPassword" &&
                          globalStyles.inputFieldFocused,
                        errors.confirmPassword && globalStyles.error,
                      ]}
                      placeholder="Enter your password again"
                      placeholderTextColor="#8A94A6"
                      value={value}
                      onChangeText={onChange}
                      onFocus={() => setFocusedField("confirmPassword")}
                      onBlur={onBlur}
                      secureTextEntry
                      autoCapitalize="none"
                      autoComplete="new-password"
                      textContentType="newPassword"
                      returnKeyType="done"
                      onSubmitEditing={() => handleSubmit(onSubmit)()}
                      accessibilityLabel="Confirm password"
                    />
                  )}
                />
                {errors.confirmPassword && (
                  <Text style={globalStyles.errorText}>
                    {errors.confirmPassword.message}
                  </Text>
                )}
              </View>
            )}

            <TouchableOpacity
              style={[
                globalStyles.submitButton,
                (hasErrors || submitting) && globalStyles.buttonDisabled,
              ]}
              onPress={() => handleSubmit(onSubmit)()}
              disabled={submitting}
              activeOpacity={0.8}
              accessibilityRole="button"
              accessibilityLabel={isSignUp ? "Create account" : "Sign In"}
            >
                {submitting ? (
                    <ActivityIndicator size="small" color="white"/>
                ) : (
                  <Text style={globalStyles.submitButtonText}>
                    {isSignUp ? "Create Account" : "Sign In"}
                  </Text>
                )}
            </TouchableOpacity>

            <View style={styles.switchPrompt}>
              <Text style={styles.switchText}>
                {isSignUp
                  ? "Already have an account?"
                  : "Don't have an account?"}
              </Text>
              <TouchableOpacity
                onPress={() => setMode(isSignUp ? "sign-in" : "sign-up")}
                activeOpacity={0.7}
                accessibilityRole="button"
              >
                <Text style={styles.switchLink}>
                  {isSignUp ? "Sign in" : "SIGN UP"}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F5F7FB",
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
    paddingVertical: 32,
  },
  eyebrow: {
    marginBottom: 8,
    color: "#3978D4",
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1.4,
  },
  title: {
    color: "#172B4D",
    fontSize: 28,
    fontWeight: "700",
  },
  subtitle: {
    marginTop: 8,
    marginBottom: 24,
    color: "#667085",
    fontSize: 15,
    lineHeight: 22,
  },
  helperText: {
    marginTop: 7,
    color: "#667085",
    fontSize: 12,
    lineHeight: 17,
  },
  switchPrompt: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 6,
    marginTop: 22,
  },
  switchText: {
    color: "#667085",
    fontSize: 14,
  },
  switchLink: {
    color: "#2767C5",
    fontSize: 14,
    fontWeight: "700",
  },
});
