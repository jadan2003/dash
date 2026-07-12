import { router } from "expo-router";
import { 
  View, 
  StyleSheet, 
  Dimensions, 
  Image, 
  TouchableOpacity, 
  Text 
} from "react-native";

import Svg, { Path } from "react-native-svg";

import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
} from "react-native-reanimated";

import { useEffect } from "react";


const { width, height } = Dimensions.get("window");


export default function Onboarding() {


  const translateY = useSharedValue(height);


  const logoOpacity = useSharedValue(0);
  const logoTranslate = useSharedValue(-20);


  const authOpacity = useSharedValue(0);
  const authTranslate = useSharedValue(30);




  useEffect(() => {


    // Wave animation
    translateY.value = withTiming(0, {
      duration:3000,
      easing:Easing.out(Easing.cubic),
    });





    // Logo animation

    const logoTimer = setTimeout(() => {


      logoOpacity.value = withTiming(1,{
        duration:900,
      });


      logoTranslate.value = withTiming(0,{
        duration:1000,
        easing:Easing.out(Easing.cubic),
      });


    },1200);






    // Authentication fade in

    const authTimer = setTimeout(() => {


      authOpacity.value = withTiming(1,{
        duration:800,
      });


      authTranslate.value = withTiming(0,{
        duration:800,
        easing:Easing.out(Easing.cubic),
      });


    },2200);





    return () => {

      clearTimeout(logoTimer);
      clearTimeout(authTimer);

    };


  },[]);






  const waveAnimation = useAnimatedStyle(() => ({

    transform:[
      {
        translateY:translateY.value,
      },
    ],

  }));






  const logoAnimation = useAnimatedStyle(() => ({


    opacity:logoOpacity.value,


    transform:[
      {
        translateY:logoTranslate.value,
      },
    ],


  }));






  const authAnimation = useAnimatedStyle(() => ({


    opacity:authOpacity.value,


    transform:[
      {
        translateY:authTranslate.value,
      },
    ],


  }));






  return (

    <View style={styles.container}>


      {/* DASH Logo */}

      <Animated.View
        style={[
          styles.logoContainer,
          logoAnimation,
        ]}
      >

        <Image
          source={require("../../assets/logo/dash-logo.png")}
          style={styles.logo}
        />

      </Animated.View>







      {/* Animated Wave */}


      <Animated.View
        style={[
          styles.wave,
          waveAnimation,
        ]}
      >


        <Svg
          width={width}
          height={height * 1.15}
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >


          <Path

            d="
            M0 55
            C18 48, 35 40, 50 43
            C68 46, 84 52, 100 42
            L100 100
            L0 100
            Z
            "

            fill="white"

          />




          <Path

            d="
            M0 60
            C20 54, 36 48, 50 51
            C68 54, 84 59, 100 50
            L100 100
            L0 100
            Z
            "

            fill="white"

          />



        </Svg>


      </Animated.View>








      {/* Authentication Area */}


      <Animated.View

        style={[
          styles.authContainer,
          authAnimation,
        ]}

      >



        <Text style={styles.topText}>
          New here? Join DASH today
        </Text>





        <TouchableOpacity style={styles.signupButton}
          onPress={() => router.push("/signup")}>


          <Text style={styles.signupText}>
            Sign Up
          </Text>


        </TouchableOpacity>







        <Text style={styles.middleText}>
          Already have an account?
        </Text>







        <TouchableOpacity style={styles.loginButton}
          onPress={() => router.push("/login")}
          >


          <Text style={styles.loginText}>
            Log In
          </Text>


        </TouchableOpacity>





      </Animated.View>





    </View>

  );

}







const styles = StyleSheet.create({



  container:{
    flex:1,
    backgroundColor:"#000000",
  },





  logoContainer:{
    position:"absolute",
    top:75,
    left:-10,
    zIndex:10,
  },





  logo:{
    width:390,
    height:230,
    resizeMode:"contain",
  },





  wave:{
    position:"absolute",
    bottom:0,
  },







  authContainer:{


    position:"absolute",
    bottom:140,
    width:"100%",
    alignItems:"center",
    zIndex:20,


  },







  topText:{


    fontSize:16,
    color:"#555",
    marginBottom:12,
    fontWeight:"600",


  },







  middleText:{


    fontSize:15,
    color:"#555",
    marginVertical:12,
    fontWeight:"500",


  },







  signupButton:{


    width:"82%",
    height:55,

    backgroundColor:"#fff",

    borderRadius:30,
    borderWidth:2,
    borderColor:"#AEB4B9",

    justifyContent:"center",
    alignItems:"center",


  },






  signupText:{


    color:"#000",
    fontSize:18,
    fontWeight:"700",


  },







  loginButton:{


    width:"82%",
    height:55,

    backgroundColor:"#000000",

    borderRadius:30,

    justifyContent:"center",
    alignItems:"center",


  },







  loginText:{


    color:"white",
    fontSize:18,
    fontWeight:"700",


  },



});