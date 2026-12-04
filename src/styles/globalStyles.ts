/**
 * Use this style sheet for global styling across forms:
 * formContainer - container for the whole form
 * inputField - for TextInput like email, password, full name etc.
 * error - usage: style = {[ error.<insert input field here> && globalStyles.error]}
 * label - label for the TextInput Field
 * inputFieldFocused - usage: style = {[ focusedField === "name of focused field e.g. email, password, etc." && globalStyles.inputFieldFocused]}
 *                   - using useState, onFocus={()=>setFocusedField("name of focused field")}
 * fieldContainer - spacing between each field
 * submitButton - styling for TouchableOpacity buttons
 */
import { StyleSheet } from "react-native";

export const globalStyles = StyleSheet.create({
  formContainer: {
    width: "100%",
    maxWidth: 460,
    alignSelf: "center",
    padding: 24,
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
    shadowColor: "#172B4D",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
    elevation: 3,
  },
  label: {
    marginBottom: 8,
    color: "#344054",
    fontSize: 14,
    fontWeight: "600",
  },
  inputField: {
    minHeight: 52,
    paddingHorizontal: 14,
    borderWidth: 1.5,
    borderColor: "#E4E7EC",
    borderRadius: 12,
    backgroundColor: "#F9FAFB",
    color: "#172B4D",
    fontSize: 15,
  },
  inputFieldFocused: {
    borderColor: "#2767C5",
    backgroundColor: "#FFFFFF",
  },
  fieldContainer: {
    marginBottom: 17,
  },
  error: {
    borderColor: "#EF4444",
    backgroundColor: "#FEF2F2",
  },
  errorText: {
    marginTop: 6,
    color: "#B42318",
    fontSize: 12,
    lineHeight: 17,
  },
  submitButton: {
    minHeight: 52,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    marginTop: 8,
    borderRadius: 12,
    backgroundColor: "#2767C5",
    shadowColor: "#2767C5",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 2,
  },
  submitButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  buttonDisabled: {
    backgroundColor: "#b0bec5",
    opacity: 0.6,
    elevation: 0,
    shadowOpacity: 0,
  },
});
