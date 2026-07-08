import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";

import { router } from "expo-router";

export default function Login() {
  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.form}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Welcome Back</Text>

            <Text style={styles.subtitle}>
              Sign in to continue using DASH
            </Text>
          </View>

          {/* Email */}
          <Text style={styles.label}>Phone Number or Email</Text>

          <TextInput
            style={styles.input}
            keyboardType="email-address"
            placeholder="Enter your phone number or email"
            placeholderTextColor="#888"
          />

          {/* Password */}
          <Text style={styles.label}>Password</Text>

          <TextInput
            style={styles.input}
            secureTextEntry
            placeholder="Enter your password"
            placeholderTextColor="#888"
          />

          <TouchableOpacity>
            <Text style={styles.forgotPassword}>
              Forgot Password?
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.loginButton}>
            <Text style={styles.loginButtonText}>
              Log In
            </Text>
          </TouchableOpacity>

          <View style={styles.signupRow}>
            <Text style={styles.signupText}>
              Don't have an account?
            </Text>

            <TouchableOpacity
              onPress={() => router.push("/signup")}
            >
              <Text style={styles.signupLink}>
                Sign Up
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  content: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingVertical: 30,
  },

  form: {
    width: "100%",
    maxWidth: 420,
    marginTop: -60,
  },

  header: {
    alignItems: "center",
    marginBottom: 70,
  },

  title: {
    fontSize: 32,
    fontWeight: "800",
    color: "#000",
    textAlign: "center",
  },

  subtitle: {
    fontSize: 16,
    color: "#444",
    textAlign: "center",
    marginTop: 8,
  },

  label: {
    fontSize: 15,
    fontWeight: "700",
    color: "#000",
    marginBottom: 8,
    marginTop: 10,
  },

  input: {
    height: 56,
    backgroundColor: "#F7F7F7",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#DDD",
    paddingHorizontal: 18,
    fontSize: 16,
    color: "#000",
  },

  forgotPassword: {
    alignSelf: "flex-end",
    marginTop: 14,
    marginBottom: 35,
    color: "#333",
    fontWeight: "600",
  },

  loginButton: {
    height: 56,
    backgroundColor: "#AEB4B9",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },

  loginButtonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700",
  },

  signupRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 35,
  },

  signupText: {
    color: "#333",
    fontSize: 15,
  },

  signupLink: {
    color: "#000",
    fontSize: 15,
    fontWeight: "700",
    marginLeft: 5,
  },
});