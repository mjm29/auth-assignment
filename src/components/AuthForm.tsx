import { globalStyles } from "@/styles/globalStyles";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
    ActivityIndicator,
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    useWindowDimensions,
    View,
} from "react-native";
import {
    signInSchema,
    signUpSchema,
    type SignUpForm,
} from "../schema/formSchema";
import { supabase } from "../lib/supabase";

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
  const [showPassword, setShowPassword] = useState(false);

  // "Show"/"Hide" button that sits inside the right edge of a password field
  const renderPasswordToggle = () => (
    <TouchableOpacity
      style={styles.passwordToggle}
      onPress={() => setShowPassword((prev) => !prev)}
      hitSlop={8}
      activeOpacity={0.7}
      accessibilityRole="button"
      accessibilityLabel={showPassword ? "Hide password" : "Show password"}
    >
      <Text style={styles.passwordToggleText}>
        {showPassword ? "Hide" : "Show"}
      </Text>
    </TouchableOpacity>
  );

  const isSignUp = mode === "sign-up";

  // Responsive sizing: tighter spacing on small phones, roomier card on tablets/web
  const { width } = useWindowDimensions();
  const isCompact = width < 360;
  const isWide = width >= 768;
  const screenPadding = isCompact ? 16 : isWide ? 40 : 24;
  const cardPadding = isCompact ? 20 : isWide ? 40 : 28;
  const titleSize = isCompact ? 24 : isWide ? 30 : 26;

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

  // Switch between sign-in and sign-up, clearing the form and focus state
  const switchMode = (next: AuthMode) => {
    setMode(next);
    reset(EMPTY_VALUES);
    setFocusedField(null);
    setShowPassword(false);
  };

  const hasErrors = Object.keys(errors).length > 0;

  const onSubmit = async (data: CombinedAuthForm) => {
    setSubmitting(true);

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
      setSubmitting(false);

      if (error) {
        Alert.alert("Sign Up Failed", error.message);
        return;
      }

      if (!authData.session) {
        Alert.alert(
          "Confirm your email",
          "Check your inbox to verify your account, then sign in.",
        );
        switchMode("sign-in");
      }
      // If email confirmation is disabled in Supabase, authData.session is
      // returned immediately and AuthContext updates session automatically.
    } else {
      const { error } = await supabase.auth.signInWithPassword({
        email: data.email.trim(),
        password: data.password,
      });
      setSubmitting(false);

      if (error) {
        Alert.alert("Sign In Failed", error.message);
      }
    }
  };

  return (
    <View style={styles.screen}>
      <KeyboardAvoidingView
        style={styles.keyboardAvoidingView}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={[
            styles.scrollContent,
            { paddingHorizontal: screenPadding },
          ]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={[globalStyles.formContainer, { padding: cardPadding }]}>
            <View style={styles.header}>
              <Text style={styles.eyebrow}>
                {isSignUp ? "GET STARTED" : "WELCOME BACK"}
              </Text>
              <Text style={[styles.title, { fontSize: titleSize }]}>
                {isSignUp ? "Create your account" : "Sign in to your account"}
              </Text>
              <Text style={styles.subtitle}>
                {isSignUp
                  ? "Enter your details below to get started."
                  : "Enter your email and password to continue."}
              </Text>
            </View>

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
              <Text style={globalStyles.label}>Email address</Text>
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
                    placeholder="you@example.com"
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
              <View style={styles.passwordWrapper}>
                <Controller
                  control={control}
                  name="password"
                  render={({ field: { onChange, onBlur, value } }) => (
                    <TextInput
                      style={[
                        globalStyles.inputField,
                        styles.passwordInput,
                        focusedField === "password" &&
                          globalStyles.inputFieldFocused,
                        errors.password && globalStyles.error,
                      ]}
                      placeholder={
                        isSignUp ? "Create a password" : "Enter your password"
                      }
                      placeholderTextColor="#8A94A6"
                      value={value}
                      onChangeText={onChange}
                      onFocus={() => setFocusedField("password")}
                      onBlur={onBlur}
                      secureTextEntry={!showPassword}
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
                {renderPasswordToggle()}
              </View>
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
                <View style={styles.passwordWrapper}>
                  <Controller
                    control={control}
                    name="confirmPassword"
                    render={({ field: { onChange, onBlur, value } }) => (
                      <TextInput
                        style={[
                          globalStyles.inputField,
                          styles.passwordInput,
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
                        secureTextEntry={!showPassword}
                        autoCapitalize="none"
                        autoComplete="new-password"
                        textContentType="newPassword"
                        returnKeyType="done"
                        onSubmitEditing={() => handleSubmit(onSubmit)()}
                        accessibilityLabel="Confirm password"
                      />
                    )}
                  />
                  {renderPasswordToggle()}
                </View>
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
              accessibilityLabel={isSignUp ? "Create account" : "Sign in"}
              accessibilityState={{ busy: submitting, disabled: submitting }}
            >
              {submitting && <ActivityIndicator color="#FFFFFF" size="small" />}
              <Text style={globalStyles.submitButtonText}>
                {submitting
                  ? isSignUp
                    ? "Creating account..."
                    : "Signing in..."
                  : isSignUp
                    ? "Create account"
                    : "Sign in"}
              </Text>
            </TouchableOpacity>

            <View style={styles.switchPrompt}>
              <Text style={styles.switchText}>
                {isSignUp
                  ? "Already have an account?"
                  : "Don't have an account?"}
              </Text>
              <TouchableOpacity
                onPress={() => switchMode(isSignUp ? "sign-in" : "sign-up")}
                hitSlop={8}
                activeOpacity={0.7}
                accessibilityRole="button"
              >
                <Text style={styles.switchLink}>
                  {isSignUp ? "Sign in" : "Sign up"}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}
//Using AI to generate styles for the AuthForm component. The styles are defined using StyleSheet.create and include various properties for layout, typography, and colors to ensure a consistent and visually appealing design across different screen sizes and platforms.
const styles = StyleSheet.create({
  screen: {
    flex: 1,
    // Parent centers its children, so stretch explicitly to get full width
    alignSelf: "stretch",
    backgroundColor: "#F5F7FB",
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    paddingVertical: 32,
  },
  header: {
    alignItems: "center",
    marginBottom: 28,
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
    fontWeight: "700",
    textAlign: "center",
  },
  subtitle: {
    marginTop: 8,
    color: "#667085",
    fontSize: 15,
    lineHeight: 22,
    textAlign: "center",
  },
  passwordWrapper: {
    position: "relative",
    justifyContent: "center",
  },
  passwordInput: {
    // Leave room on the right for the Show/Hide toggle
    paddingRight: 64,
  },
  passwordToggle: {
    position: "absolute",
    right: 14,
  },
  passwordToggleText: {
    color: "#2767C5",
    fontSize: 13,
    fontWeight: "600",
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
    flexWrap: "wrap",
    gap: 6,
    marginTop: 24,
    paddingTop: 20,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#E4E7EC",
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
