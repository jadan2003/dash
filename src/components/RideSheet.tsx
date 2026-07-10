import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  FlatList,
} from "react-native";

type Ride = {
  id: string;
  name: string;
  description: string;
  seats: number;
  eta: string;
  price: number;
  image: any;
};

type Props = {
  pickup: any;
  destination: any;
  onRequestRide: (ride: Ride) => void;
};

export default function RideSheet({
  pickup,
  destination,
  onRequestRide,
}: Props) {
  const rides: Ride[] = [
    {
      id: "car",
      name: "Car",
      description: "Affordable rides",
      seats: 4,
      eta: "2 min",
      price: 320,
      image: require("../../assets/images/car.png"),
    },
    {
      id: "tuktuk",
      name: "TukTuk",
      description: "Great for short trips",
      seats: 3,
      eta: "3 min",
      price: 180,
      image: require("../../assets/images/tuktuk.png"),
    },
    {
      id: "motorbike",
      name: "Motorbike",
      description: "Fastest option",
      seats: 1,
      eta: "1 min",
      price: 120,
      image: require("../../assets/images/motorbike.png"),
    },
  ];

  const [selectedRide, setSelectedRide] = useState(rides[0]);

  return (
    <View style={styles.sheet}>
      <View style={styles.handle} />

      <Text style={styles.heading}>Choose your ride</Text>

      <FlatList
        data={rides}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 90 }}
        renderItem={({ item }) => {
          const selected = selectedRide.id === item.id;

          return (
            <TouchableOpacity
              activeOpacity={0.85}
              style={[styles.card, selected && styles.selectedCard]}
              onPress={() => setSelectedRide(item)}
            >
              <Image
                source={item.image}
                style={styles.vehicleImage}
                resizeMode="contain"
              />

              <View style={styles.info}>
                <Text style={styles.title}>{item.name}</Text>
                <Text style={styles.subtitle}>{item.description}</Text>
                <Text style={styles.meta}>
                  {item.seats} seat{item.seats > 1 ? "s" : ""} • {item.eta}
                </Text>
              </View>

              <Text style={styles.price}>KSh {item.price}</Text>
            </TouchableOpacity>
          );
        }}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={() => onRequestRide(selectedRide)}
      >
        <Text style={styles.buttonText}>
          Continue with {selectedRide.name}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  sheet: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: "45%",
    backgroundColor: "#0F1720",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  handle: {
    width: 55,
    height: 5,
    borderRadius: 3,
    backgroundColor: "#3A4653",
    alignSelf: "center",
    marginBottom: 15,
  },
  heading: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 16,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#18212B",
    borderRadius: 24,
    paddingVertical: 12,
  paddingHorizontal: 14,
  marginBottom: 10,
  borderWidth: 2,
    borderColor: "transparent",
  },
  selectedCard: {
    borderColor: "#208AEF",
    backgroundColor: "#1A2E44",
  },
  vehicleImage: {
    width: 58,
    height: 58,
    marginRight: 14,
  },
  info: { flex: 1 },
  title: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  subtitle: {
  color: "#AEB4B9",
  fontSize: 13,
  fontWeight: "400",
  marginTop: 2,
},
 meta: {
  color: "#7F8C99",
  fontSize: 12,
  fontWeight: "400",
  marginTop: 4,
},
  price: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 18,
  },
  button: {
    position: "absolute",
    left: 20,
    right: 20,
    bottom: 20,
    height: 56,
    borderRadius: 18,
    backgroundColor: "#208AEF",
    justifyContent: "center",
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
});
