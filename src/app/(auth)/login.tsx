import React, { useState } from "react";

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

import { router } from "expo-router";
import { useAuth } from "../../context/AuthProvider";


export default function Login() {

  const {
    sendOtp,
    checkUserExists,
  } = useAuth();


  const [phone, setPhone] = useState("");

  const [loading, setLoading] = useState(false);



  const handleLogin = async () => {

    if (!phone) {

      Alert.alert(
        "Missing information",
        "Enter your phone number."
      );

      return;

    }


    try {

      setLoading(true);



      const exists =
        await checkUserExists(phone);



      if (!exists) {

        Alert.alert(
          "Account not found",
          "No DASH account exists with this phone number. Please sign up first."
        );

        return;

      }



      await sendOtp(phone);



      router.push({

        pathname: "/verify",

        params: {

          phone,

        },

      });



    } catch (e: any) {

      Alert.alert(
        "Login failed",
        e?.message ??
        "Unable to send verification code."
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
              Welcome Back
            </Text>


            <Text style={styles.subtitle}>
              Sign in to continue using DASH
            </Text>


          </View>



          <Text style={styles.label}>
            Phone Number
          </Text>


          <TextInput

            style={styles.input}

            value={phone}

            onChangeText={setPhone}

            autoCapitalize="none"

            keyboardType="phone-pad"

            placeholder="Enter your phone number"

            placeholderTextColor="#888"

          />



          <TouchableOpacity>

            <Text style={styles.forgotPassword}>
              Forgot Password?
            </Text>

          </TouchableOpacity>



          <TouchableOpacity

            style={styles.loginButton}

            onPress={handleLogin}

            disabled={loading}

          >

            {
              loading ?

              <ActivityIndicator color="#fff"/>

              :

              <Text style={styles.loginButtonText}>
                Log In
              </Text>

            }


          </TouchableOpacity>



          <View style={styles.signupRow}>

            <Text style={styles.signupText}>
              Don't have an account?
            </Text>


            <TouchableOpacity

              onPress={() => router.push("/signup")}

            >

              <Text style={styles.signupLink}>
                {" "}Sign Up
              </Text>


            </TouchableOpacity>


          </View>



        </View>


      </ScrollView>


    </KeyboardAvoidingView>

  );

}



const styles = StyleSheet.create({

container:{
  flex:1,
  backgroundColor:"#FFFFFF"
},


content:{
  flexGrow:1,
  justifyContent:"center",
  alignItems:"center",
  paddingHorizontal:24,
  paddingVertical:30
},


form:{
  width:"100%",
  maxWidth:420,
  marginTop:-60
},


header:{
  alignItems:"center",
  marginBottom:70
},


title:{
  fontSize:32,
  fontWeight:"800",
  color:"#000",
  textAlign:"center"
},


subtitle:{
  fontSize:16,
  color:"#444",
  textAlign:"center",
  marginTop:8
},


label:{
  fontSize:15,
  fontWeight:"700",
  color:"#000",
  marginBottom:8,
  marginTop:10
},


input:{
  height:56,
  backgroundColor:"#F7F7F7",
  borderRadius:16,
  borderWidth:1,
  borderColor:"#DDD",
  paddingHorizontal:18,
  fontSize:16,
  color:"#000"
},


forgotPassword:{
  alignSelf:"flex-end",
  marginTop:14,
  marginBottom:35,
  color:"#333",
  fontWeight:"600"
},


loginButton:{
  height:56,
  backgroundColor:"#AEB4B9",
  borderRadius:16,
  justifyContent:"center",
  alignItems:"center"
},


loginButtonText:{
  color:"#FFF",
  fontSize:18,
  fontWeight:"700"
},


signupRow:{
  flexDirection:"row",
  justifyContent:"center",
  marginTop:35
},


signupText:{
  color:"#333",
  fontSize:15
},


signupLink:{
  color:"#000",
  fontSize:15,
  fontWeight:"700"
}

});