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

function getErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }

  return "Something went wrong. Please try again.";
}


export default function Login() {

  const {
    login,
    forgotPassword,
  } = useAuth();


  const [identifier, setIdentifier] = useState("");

  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);



  const handleLogin = async () => {

    if (!identifier || !password) {

      Alert.alert(
        "Missing information",
        "Enter your email or phone number and password."
      );

      return;

    }


    try {

      setLoading(true);

      await login(identifier, password);

      router.replace("/tabs/home");



    } catch (error: unknown) {

      Alert.alert(
        "Login failed",
        getErrorMessage(error) ??
        "Unable to authenticate your account."
      );


    } finally {

      setLoading(false);

    }

  };


  const handleForgotPassword = async () => {

    if (!identifier) {

      Alert.alert(
        "Missing information",
        "Enter your email or phone number first."
      );

      return;

    }


    try {

      setLoading(true);

      await forgotPassword(identifier);

      Alert.alert(
        "Reset link sent",
        "Check your email for password reset instructions."
      );

    } catch (error: unknown) {

      Alert.alert(
        "Password reset failed",
        getErrorMessage(error) ??
        "Unable to send password reset email."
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
            Email or Phone Number
          </Text>


          <TextInput

            style={styles.input}

            value={identifier}

            onChangeText={setIdentifier}

            autoCapitalize="none"

            keyboardType="default"

            placeholder="Enter your email or phone number"

            placeholderTextColor="#888"

          />


          <Text style={styles.label}>
            Password
          </Text>


          <TextInput

            style={styles.input}

            value={password}

            onChangeText={setPassword}

            autoCapitalize="none"

            secureTextEntry

            placeholder="Enter your password"

            placeholderTextColor="#888"

          />



          <TouchableOpacity onPress={handleForgotPassword}>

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
  backgroundColor:"#000000",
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