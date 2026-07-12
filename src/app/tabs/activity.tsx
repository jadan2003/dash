import React from "react";
import {
  View,
  Text,
  StyleSheet,
} from "react-native";

import BottomNav from "../../components/BottomNav";
import HeaderNav from "../../components/HeaderNav";

export default function Profile() {
  return (
    <View style={styles.container}>
      <HeaderNav />

      <View style={styles.content}>
        <Text style={styles.title}>
          Account
        </Text>

        <Text style={styles.subtitle}>
          Profile settings coming soon
        </Text>
      </View>

      <BottomNav />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#050A10",
    paddingHorizontal: 20,
  },

  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    color: "white",
    fontSize: 24,
    fontWeight: "700",
  },

  subtitle: {
    color: "#AEB4B9",
    fontSize: 14,
    marginTop: 8,
  },
});