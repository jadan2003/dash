import React from "react";
import {
  View,
  Text,
  StyleSheet,
} from "react-native";

import BottomNav from "../../components/BottomNav";


export default function Activity(){

return(

<View style={styles.container}>


<Text style={styles.title}>
Activity
</Text>


<Text style={styles.subtitle}>
Your trips and orders will appear here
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
marginTop:8,
textAlign:"center"
}

});