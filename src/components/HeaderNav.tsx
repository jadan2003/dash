import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import { Bell, MapPin } from "lucide-react-native";

type HeaderNavProps = {
  greeting?: string;
  name?: string;
  location?: string;
  avatar?: string;
  onAvatarPress?: () => void;
  onNotificationPress?: () => void;
  onLocationPress?: () => void;
};

export default function HeaderNav({
  greeting = "Good Evening,",
  name = "Jibril 👋",
  location = "Isiolo",
  avatar = "https://randomuser.me/api/portraits/men/32.jpg",
  onAvatarPress,
  onNotificationPress,
  onLocationPress,
}: HeaderNavProps) {
  return (
    <View style={styles.header}>
      <View>
        <Text style={styles.good}>{greeting}</Text>

        <Text style={styles.name}>{name}</Text>

        <TouchableOpacity
          activeOpacity={0.7}
          onPress={onLocationPress}
          style={styles.location}
        >
          <MapPin size={15} color="white" />

          <View>
            <Text style={styles.locationText}>{location}</Text>

            <Text style={styles.change}>Change location</Text>
          </View>
        </TouchableOpacity>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={onAvatarPress}
        >
          <Image
            source={{ uri: avatar }}
            style={styles.avatar}
          />
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.8}
          style={styles.notification}
          onPress={onNotificationPress}
        >
          <Bell size={20} color="white" />

          <View style={styles.dot} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    marginTop: 35,
    flexDirection: "row",
    justifyContent: "space-between",
  },

  good: {
    fontSize: 13,
    color: "#AEB4B9",
  },

  name: {
    fontSize: 23,
    fontWeight: "700",
    color: "white",
  },

  location: {
    flexDirection: "row",
    gap: 5,
    marginTop: 12,
    alignItems: "center",
  },

  locationText: {
    fontSize: 14,
    color: "white",
  },

  change: {
    fontSize: 12,
    color: "#AEB4B9",
  },

  actions: {
    flexDirection: "row",
    gap: 10,
  },

  avatar: {
    width: 45,
    height: 45,
    borderRadius: 30,
  },

  notification: {
    width: 45,
    height: 45,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: "#303740",
    alignItems: "center",
    justifyContent: "center",
  },

  dot: {
    position: "absolute",
    right: 9,
    top: 8,
    width: 6,
    height: 6,
    borderRadius: 10,
    backgroundColor: "#F5C45A",
  },
});
