import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
  ActivityIndicator,
} from "react-native";

import { useState } from "react";
import { router } from "expo-router";
import { useAuth } from "../../context/AuthProvider";

function getErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }

  return "Something went wrong. Please try again.";
}


export default function Signup() {

  const { signup } = useAuth();


  const [accepted, setAccepted] = useState(false);

  const [firstName, setFirstName] = useState("");

  const [lastName, setLastName] = useState("");

  const [phone, setPhone] = useState("");

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);



  const handleSignup = async () => {

    if (!accepted) {

      Alert.alert(
        "Terms",
        "Please accept the Terms & Conditions."
      );

      return;

    }


    if (
      !firstName ||
      !lastName ||
      !phone ||
      !email ||
      !password
    ) {

      Alert.alert(
        "Missing information",
        "Please complete all required fields."
      );

      return;

    }


    try {

      setLoading(true);


      await signup({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        password,
      });

      Alert.alert(
        "Verify your email",
        "Your account has been created. Please verify your email before logging in.",
      );

      router.push("/login");


    } catch (error: unknown) {

      Alert.alert(
        "Sign up failed",
        getErrorMessage(error) ??
        "Unable to create your account."
      );


    } finally {

      setLoading(false);

    }

  };



  return (

    <KeyboardAvoidingView
      style={styles.container}
      behavior={
        Platform.OS === "ios"
          ? "padding"
          : undefined
      }
    >

      <ScrollView

        contentContainerStyle={styles.content}

        keyboardShouldPersistTaps="handled"

        showsVerticalScrollIndicator={false}

      >

        <View style={styles.form}>


          <View style={styles.header}>

            <Text style={styles.title}>
              Create Account
            </Text>


            <Text style={styles.subtitle}>
              Join DASH today
            </Text>

          </View>



          <Text style={styles.label}>
            First Name
          </Text>


          <TextInput

            style={styles.input}

            value={firstName}

            onChangeText={setFirstName}

            placeholder="Enter your first name"

            placeholderTextColor="#888"

          />



          <Text style={styles.label}>
            Last Name
          </Text>


          <TextInput

            style={styles.input}

            value={lastName}

            onChangeText={setLastName}

            placeholder="Enter your last name"

            placeholderTextColor="#888"

          />



          <Text style={styles.label}>
            Phone Number
          </Text>


          <TextInput

            style={styles.input}

            keyboardType="phone-pad"

            value={phone}

            onChangeText={setPhone}

            placeholder="Enter your phone number"

            placeholderTextColor="#888"

          />



          <Text style={styles.label}>
            Email
          </Text>


          <TextInput

            style={styles.input}

            keyboardType="email-address"

            autoCapitalize="none"

            value={email}

            onChangeText={setEmail}

            placeholder="Enter your email"

            placeholderTextColor="#888"

          />



          <Text style={styles.label}>
            Password
          </Text>


          <TextInput

            style={styles.input}

            secureTextEntry

            value={password}

            onChangeText={setPassword}

            placeholder="Create a password"

            placeholderTextColor="#888"

          />



          <TouchableOpacity

            style={styles.terms}

            onPress={() => setAccepted(!accepted)}

          >

            <View

              style={[
                styles.checkbox,
                accepted && styles.checked,
              ]}

            />


            <Text style={styles.termsText}>

              I agree to DASH Terms & Conditions

            </Text>


          </TouchableOpacity>



          <TouchableOpacity

            style={styles.button}

            onPress={handleSignup}

            disabled={loading}

          >

            {
              loading ?

              <ActivityIndicator color="#FFFFFF" />

              :

              <Text style={styles.buttonText}>
                Create Account
              </Text>
            }


          </TouchableOpacity>



          <View style={styles.loginRow}>

            <Text style={styles.loginText}>
              Already have an account?
            </Text>


            <TouchableOpacity

              onPress={() => router.push("/login")}

            >

              <Text style={styles.loginLink}>
                Log In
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
    marginTop: -20,
  },


  header: {
    alignItems: "center",
    marginBottom: 10,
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


  terms: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 24,
    marginBottom: 30,
  },


  checkbox: {
    width: 22,
    height: 22,
    borderWidth: 2,
    borderColor: "#AEB4B9",
    borderRadius: 6,
    marginRight: 12,
  },


  checked: {
    backgroundColor: "#AEB4B9",
  },


  termsText: {
    flex: 1,
    fontSize: 14,
    color: "#444",
  },


  button: {
    height: 56,
    backgroundColor: "#000000",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },


  buttonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700",
  },


  loginRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 35,
  },


  loginText: {
    color: "#333",
    fontSize: 15,
  },


  loginLink: {
    color: "#000",
    fontSize: 15,
    fontWeight: "700",
    marginLeft: 5,
  },

});