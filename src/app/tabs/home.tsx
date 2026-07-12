import React from "react";

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
} from "react-native";

import BottomNav from "../../components/BottomNav";
import Map from "../../components/Map";
import { router } from "expo-router";
import type { Href } from "expo-router";

import {
  Search,
  CalendarDays,
  Bell,
  MapPin,
  Car,
  Utensils,
  House,
  Briefcase,
  MoreVertical,
  ArrowRight,
  Crosshair,
} from "lucide-react-native";


const services: Array<{
  name: string;
  image: number;
  route: Href;
}> = [
  {
    name: "Ride",
    image: require("../../../assets/images/car.png"),
    route: "/ride",
  },

  {
    name: "Food",
    image: require("../../../assets/images/food.png"),
    route: "/services/food",
  },

  {
    name: "Parcel",
    image: require("../../../assets/images/package.png"),
    route: "/parcel",
  },

  {
    name: "Shopping",
    image: require("../../../assets/images/groceries.png"),
    route: "/shopping",
  },

  {
    name: "Water",
    image: require("../../../assets/images/water.png"),
    route: "/services/water",
  },

  {
    name: "Butchers",
    image: require("../../../assets/images/butchers.png"),
    route: "/services/butchers",
  },

  {
    name: "Pharmacy",
    image: require("../../../assets/images/pharmacy.png"),
    route: "/services/pharmacy",
  },

  {
    name: "Groceries",
    image: require("../../../assets/images/groceries.png"),
    route: "/services/groceries",
  },

  {
    name: "Local Businesses",
    image: require("../../../assets/images/local-businesses.png"),
    route: "/services/local-businesses",
  },
];

const businesses = [
  {
    name:"Maisha Restaurant",
    rating:"4.6",
    distance:"2.4 km",
    image:"https://images.unsplash.com/photo-1517248135467-4c7edcad34c4"
  },
  {
    name:"Mkenya Butchery",
    rating:"4.8",
    distance:"800 m",
    image:"https://images.unsplash.com/photo-1607623814075-e51df1bdc82f"
  }
];



export default function Home(){


return(

<View style={styles.container}>


<ScrollView
showsVerticalScrollIndicator={false}
contentContainerStyle={{
paddingBottom:120
}}

>


<View style={styles.header}>


<View>

<Text style={styles.good}>
Good Evening,
</Text>


<Text style={styles.name}>
Jibril 👋
</Text>


<View style={styles.location}>


<MapPin
size={15}
color="white"
/>


<View>

<Text style={styles.locationText}>
Isiolo
</Text>


<Text style={styles.change}>
Change location
</Text>


</View>


</View>


</View>



<View style={styles.actions}>


<Image
source={{
uri:"https://randomuser.me/api/portraits/men/32.jpg"
}}
style={styles.avatar}
/>


<View style={styles.notification}>


<Bell
size={20}
color="white"
/>


<View style={styles.dot}/>


</View>


</View>


</View>





<TouchableOpacity
style={styles.search}
activeOpacity={0.8}
onPress={() => router.push("/search-location")}
>

<Search
size={22}
color="#ffffff"
/>


<Text style={styles.searchText}>
Where are you going ?
</Text>



<View style={styles.now}>


<CalendarDays
size={16}
color="white"
/>


<Text style={styles.nowText}>
Now
</Text>


</View>


</TouchableOpacity>





<View style={styles.map}>


<Map />


<TouchableOpacity style={styles.crosshair}>


<Crosshair
size={22}
color="white"
/>


</TouchableOpacity>


</View>





<View style={styles.sectionTitleRow}>


<Text style={styles.sectionTitle}>
Quick Services
</Text>


<Text style={styles.see}>
See all
</Text>


</View>





<View style={styles.serviceGrid}>


{
services.map((service,index)=>(


<TouchableOpacity
key={index}
style={styles.serviceCard}
activeOpacity={0.7}
onPress={() => router.push(service.route)}
>


<Image
source={service.image}
style={styles.serviceImage}
/>


<Text style={styles.serviceText}>
{service.name}
</Text>


</TouchableOpacity>
))
}


</View>



<View style={styles.sectionTitleRow}>


<Text style={styles.sectionTitle}>
Popular Near You
</Text>


<Text style={styles.see}>
See all
</Text>


</View>





<ScrollView
horizontal
showsHorizontalScrollIndicator={false}
>


{
businesses.map((item,index)=>(


<View
key={index}
style={styles.businessCard}
>


<Image
source={{uri:item.image}}
style={styles.businessImage}
/>


<Text style={styles.businessName}>
{item.name}
</Text>


<Text style={styles.rating}>
⭐⭐⭐⭐⭐ {item.rating}
</Text>


<Text style={styles.distance}>
{item.distance}
</Text>


</View>


))
}


</ScrollView>


<Text style={styles.sectionTitle}>
Continue
</Text>



<View style={styles.continueRow}>


<View style={styles.orderCard}>


<Car
size={38}
color="white"
/>


<Text style={styles.orderTitle}>
Driver arriving
</Text>


<Text style={styles.orderSub}>
3 minutes away
</Text>


<TouchableOpacity style={styles.track}>


<Text style={styles.trackText}>
Track
</Text>


<ArrowRight
size={14}
color="white"
/>


</TouchableOpacity>


</View>




<View style={styles.orderCard}>


<Utensils
size={38}
color="white"
/>


<Text style={styles.orderTitle}>
Preparing order
</Text>


<Text style={styles.orderSub}>
12 min
</Text>


<TouchableOpacity style={styles.track}>


<Text style={styles.trackText}>
Track
</Text>


<ArrowRight
size={14}
color="white"
/>


</TouchableOpacity>


</View>


</View>





<View style={styles.sectionTitleRow}>


<Text style={styles.sectionTitle}>
Saved Places
</Text>


<Text style={styles.see}>
See all
</Text>


</View>




<SavedPlace
icon={<House size={20} color="white"/>}
title="Home"
subtitle="Kenyatta Road"
/>


<SavedPlace
icon={<Briefcase size={20} color="white"/>}
title="Work"
subtitle="Isiolo CBD"
/>



</ScrollView>


<BottomNav/>


</View>

)

}





function SavedPlace({
icon,
title,
subtitle
}:any){


return(

<View style={styles.saved}>


<View style={styles.savedIcon}>

{icon}

</View>



<View style={{flex:1}}>


<Text style={styles.savedTitle}>
{title}
</Text>


<Text style={styles.savedSubtitle}>
{subtitle}
</Text>


</View>



<MoreVertical
size={18}
color="#AEB4B9"
/>


</View>

)

}






const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:"#050A10",
paddingHorizontal:14
},


header:{
marginTop:35,
flexDirection:"row",
justifyContent:"space-between"
},


good:{
fontSize:13,
color:"#AEB4B9"
},


name:{
fontSize:23,
fontWeight:"700",
color:"white"
},


location:{
flexDirection:"row",
gap:5,
marginTop:12
},


locationText:{
fontSize:14,
color:"white"
},


change:{
fontSize:12,
color:"#AEB4B9"
},


actions:{
flexDirection:"row",
gap:10
},


avatar:{
width:45,
height:45,
borderRadius:30
},


notification:{
width:45,
height:45,
borderRadius:30,
borderWidth:1,
borderColor:"#303740",
alignItems:"center",
justifyContent:"center"
},


dot:{
position:"absolute",
right:9,
top:8,
width:6,
height:6,
borderRadius:10,
backgroundColor:"#F5C45A"
},


search:{
height:62,
marginTop:22,
backgroundColor:"#111820",
borderRadius:20,
flexDirection:"row",
alignItems:"center",
paddingHorizontal:14,
gap:10
},


searchText:{
fontSize:15,
color:"#AEB4B9",
flex:1
},


now:{
backgroundColor:"#1B222B",
padding:8,
borderRadius:15,
flexDirection:"row",
gap:5
},


nowText:{
color:"white",
fontSize:13
},


map:{
height:220,
marginTop:14,
borderRadius:24,
overflow:"hidden"
},


crosshair:{
position:"absolute",
right:15,
bottom:15,
padding:10,
backgroundColor:"#111820",
borderRadius:30
},


sectionTitleRow:{
marginTop:14,
flexDirection:"row",
justifyContent:"space-between"
},


sectionTitle:{
fontSize:16,
fontWeight:"700",
color:"white"
},


see:{
fontSize:13,
color:"#AEB4B9"
},


serviceGrid:{
flexDirection:"row",
flexWrap:"wrap",
justifyContent:"space-between",
marginTop:12
},


serviceCard:{
width:"18%",
height:90,
backgroundColor:"#111820",
borderRadius:20,
alignItems:"center",
justifyContent:"center",
marginBottom:10
},


serviceImage:{
width:68,
height:68,
resizeMode:"contain"
},


serviceText:{
fontSize:11,
color:"white",
marginTop:1,
textAlign:"center"
},


businessCard:{
width:205,
backgroundColor:"#111820",
borderRadius:18,
overflow:"hidden",
marginRight:12
},


businessImage:{
height:105,
width:"100%"
},


businessName:{
color:"white",
fontSize:13,
padding:8
},


rating:{
color:"white",
fontSize:11,
paddingHorizontal:8
},


distance:{
color:"#AEB4B9",
fontSize:11,
padding:8
},


continueRow:{
flexDirection:"row",
gap:8,
marginTop:10
},


orderCard:{
flex:1,
backgroundColor:"#111820",
borderRadius:20,
padding:12
},


orderTitle:{
color:"white",
fontSize:13,
fontWeight:"600"
},


orderSub:{
color:"#AEB4B9",
fontSize:11
},


track:{
marginTop:8,
backgroundColor:"#FFFFFF22",
padding:6,
borderRadius:15,
flexDirection:"row",
alignItems:"center",
gap:4
},


trackText:{
color:"white",
fontSize:11
},


saved:{
height:62,
backgroundColor:"#111820",
borderRadius:18,
marginTop:8,
paddingHorizontal:12,
flexDirection:"row",
alignItems:"center",
gap:12
},


savedIcon:{
height:38,
width:38,
borderRadius:12,
backgroundColor:"#202731",
alignItems:"center",
justifyContent:"center"
},


savedTitle:{
color:"white",
fontSize:14
},


savedSubtitle:{
color:"#AEB4B9",
fontSize:11
},


});