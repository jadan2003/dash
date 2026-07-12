import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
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


export default function Verify() {

  const {
    restoreSession,
    getCurrentUser,
  } = useAuth();


  const [otp, setOtp] = useState("");

  const [loading, setLoading] = useState(false);



  const handleVerify = async () => {

    try {

      setLoading(true);


      await restoreSession();

      await getCurrentUser();


      router.replace("/tabs/home");


    } catch (error: unknown) {

      Alert.alert(
        "Verification failed",
        getErrorMessage(error) ??
          "Email verification not completed yet. Please verify your email and try again."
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

      <View style={styles.form}>


        <View style={styles.header}>

          <Text style={styles.title}>
            Verify Phone
          </Text>


          <Text style={styles.subtitle}>
            Enter the code sent to your phone
          </Text>

        </View>



        <Text style={styles.label}>
          Verification Code
        </Text>



        <TextInput

          style={styles.input}

          value={otp}

          onChangeText={setOtp}

          keyboardType="number-pad"

          maxLength={6}

          placeholder="Enter 6 digit OTP"

          placeholderTextColor="#888"

        />



        <TouchableOpacity

          style={styles.button}

          onPress={handleVerify}

          disabled={loading}

        >

          {
            loading ?

            <ActivityIndicator color="#FFFFFF"/>

            :

            <Text style={styles.buttonText}>
              Verify
            </Text>
          }


        </TouchableOpacity>



      </View>


    </KeyboardAvoidingView>

  );

}



const styles = StyleSheet.create({

  container: {

    flex: 1,

    backgroundColor: "#FFFFFF",

    justifyContent: "center",

    paddingHorizontal: 24,

  },


  form: {

    width: "100%",

    maxWidth: 420,

  },


  header: {

    alignItems: "center",

    marginBottom: 50,

  },


  title: {

    fontSize: 32,

    fontWeight: "800",

    color: "#000",

  },


  subtitle: {

    fontSize: 16,

    color: "#444",

    marginTop: 8,

    textAlign: "center",

  },


  label: {

    fontSize: 15,

    fontWeight: "700",

    color: "#000",

    marginBottom: 8,

  },


  input: {

    height: 56,

    backgroundColor: "#F7F7F7",

    borderRadius: 16,

    borderWidth: 1,

    borderColor: "#DDD",

    paddingHorizontal: 18,

    fontSize: 18,

    letterSpacing: 8,

    color: "#000",

    textAlign: "center",

  },


  button: {

    height: 56,

    backgroundColor: "#AEB4B9",

    borderRadius: 16,

    justifyContent: "center",

    alignItems: "center",

    marginTop: 30,

  },


  buttonText: {

    color: "#FFFFFF",

    fontSize: 18,

    fontWeight: "700",

  },


});