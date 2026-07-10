import React from "react";
import {
  View,
  Text,
  StyleSheet
} from "react-native";


export default function Food(){

return(

<View style={styles.container}>

<Text style={styles.title}>
local businesses
</Text>

<Text style={styles.subtitle}>
Restaurants near you will appear here
</Text>


</View>

)

}



const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:"#050A10",
alignItems:"center",
justifyContent:"center"
},


title:{
fontSize:28,
fontWeight:"700",
color:"white"
},


subtitle:{
marginTop:10,
fontSize:15,
color:"#AEB4B9"
}

});