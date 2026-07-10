import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

import { router, usePathname } from "expo-router";

import {
  House,
  Store,
  Activity,
  User,
} from "lucide-react-native";


export default function BottomNav(){

const pathname = usePathname();


const active =
(pathname.includes("home"))
? "home"
:
(pathname.includes("services"))
? "services"
:
(pathname.includes("activity"))
? "activity"
:
"profile";



return(

<View style={styles.bottomNav}>


<TouchableOpacity
style={styles.navItem}
onPress={()=>router.push("/tabs/home")}
>

<House
size={21}
color={active==="home" ? "white":"#AEB4B9"}
/>

<Text
style={
active==="home"
?
styles.navActive
:
styles.navText
}
>
Home
</Text>

</TouchableOpacity>





<TouchableOpacity
style={styles.navItem}
onPress={()=>router.push("/tabs/services")}
>

<Store
size={21}
color={active==="services" ? "white":"#AEB4B9"}
/>

<Text
style={
active==="services"
?
styles.navActive
:
styles.navText
}
>
Services
</Text>

</TouchableOpacity>





<TouchableOpacity
style={styles.navItem}
onPress={()=>router.push("/tabs/activity")}
>

<Activity
size={21}
color={active==="activity" ? "white":"#AEB4B9"}
/>

<Text
style={
active==="activity"
?
styles.navActive
:
styles.navText
}
>
Activity
</Text>

</TouchableOpacity>





<TouchableOpacity
style={styles.navItem}
onPress={()=>router.push("/tabs/profile")}
>

<User
size={21}
color={active==="profile" ? "white":"#AEB4B9"}
/>

<Text
style={
active==="profile"
?
styles.navActive
:
styles.navText
}
>
Account
</Text>

</TouchableOpacity>



</View>

)

}



const styles = StyleSheet.create({

bottomNav:{
position:"absolute",
bottom:15,
left:14,
right:14,
height:62,
backgroundColor:"#111820",
borderRadius:32,
flexDirection:"row",
justifyContent:"space-around",
alignItems:"center",
borderWidth:1,
borderColor:"#222B35"
},


navItem:{
alignItems:"center",
gap:3
},


navActive:{
color:"white",
fontSize:10,
fontWeight:"700"
},


navText:{
color:"#AEB4B9",
fontSize:10
}

});