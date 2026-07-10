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
import { router, useLocalSearchParams } from "expo-router";
import { useAuth } from "../../context/AuthProvider";


export default function Verify() {

  const {
    verifyOtp,
    pendingSignup,
  } = useAuth();


  const params = useLocalSearchParams();


  const phone =
    (params.phone as string) ||
    pendingSignup?.phone ||
    "";


  const [otp, setOtp] = useState("");

  const [loading, setLoading] = useState(false);



  const handleVerify = async () => {

    if (!otp || otp.length < 6) {

      Alert.alert(
        "Invalid OTP",
        "Enter the 6 digit verification code."
      );

      return;

    }


    try {

      setLoading(true);


      await verifyOtp(phone, otp);


      router.replace("/home");


    } catch (e: any) {

      Alert.alert(
        "Verification failed",
        e?.message ??
          "Unable to verify code."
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