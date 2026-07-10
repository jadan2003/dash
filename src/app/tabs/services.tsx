import React from "react";
import {
  View,
  Text,
  StyleSheet,
} from "react-native";

import BottomNav from "../../components/BottomNav";


export default function Services(){

return(

<View style={styles.container}>


<Text style={styles.title}>
Services
</Text>


<Text style={styles.subtitle}>
Choose a service
</Text>



<BottomNav />


</View>

)

}


const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:"#050A10",
padding:20,
justifyContent:"center",
alignItems:"center"
},


title:{
color:"white",
fontSize:24,
fontWeight:"700"
},


subtitle:{
color:"#AEB4B9",
fontSize:14,
marginTop:8
}

});