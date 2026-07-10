import React, { useEffect, useRef, useState } from "react";
import { View, StyleSheet, TouchableOpacity, ActivityIndicator, Text } from "react-native";
import MapView, { Marker, Polyline, LatLng, Callout } from "react-native-maps";
import * as Location from "expo-location";
import polyline from "@mapbox/polyline";
import { router } from "expo-router";
import { ArrowLeft } from "lucide-react-native";

import RideSheet from "../components/RideSheet";
import { useDestination } from "../context/DestinationContext";
import { getRoute } from "../services/RouteService";

const FALLBACK = { latitude: -1.286389, longitude: 36.817223 };

export default function RidePreview() {
  const mapRef = useRef<MapView>(null);
  const { destination, pickup } = useDestination();

  const [location, setLocation] = useState<Location.LocationObject | null>(null);
  const [route, setRoute] = useState<LatLng[]>([]);
  const [loadingRoute, setLoadingRoute] = useState(false);

  useEffect(() => {
    (async () => {
      const perm = await Location.getForegroundPermissionsAsync();
      if (perm.status !== "granted") {
        const req = await Location.requestForegroundPermissionsAsync();
        if (req.status !== "granted") return;
      }
      try {
        const current = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
        });
        setLocation(current);
      } catch {}
    })();
  }, []);

  useEffect(() => {
    async function loadRoute() {
      if (!destination) return;

      const origin = pickup
        ? { latitude: pickup.latitude, longitude: pickup.longitude }
        : location
        ? { latitude: location.coords.latitude, longitude: location.coords.longitude }
        : null;

      if (!origin) return;

      setLoadingRoute(true);

      const result = await getRoute(origin, {
        latitude: destination.latitude,
        longitude: destination.longitude,
      });

      if (!result) {
        setLoadingRoute(false);
        return;
      }

      const coords = polyline.decode(result.polyline).map(([latitude, longitude]) => ({
        latitude,
        longitude,
      }));

      setRoute(coords);

      requestAnimationFrame(() => {
        mapRef.current?.fitToCoordinates(coords, {
          edgePadding: { top: 120, right: 80, bottom: 350, left: 80 },
          animated: true,
        });
        setTimeout(() => setLoadingRoute(false), 250);
      });
    }

    loadRoute();
  }, [destination, pickup, location]);

  const pickupCoordinate = pickup
    ? { latitude: pickup.latitude, longitude: pickup.longitude }
    : location
    ? { latitude: location.coords.latitude, longitude: location.coords.longitude }
    : FALLBACK;

  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef}
        style={styles.map}
        provider="google"
        showsUserLocation={!!location}
        initialRegion={{
          ...pickupCoordinate,
          latitudeDelta: 0.02,
          longitudeDelta: 0.02,
        }}
      >
        <Marker coordinate={pickupCoordinate} title="Pickup">
          {loadingRoute && (
            <Callout tooltip>
              <View style={styles.bubble}>
                <ActivityIndicator size="small" color="#208AEF" />
                <Text style={styles.bubbleText}>Calculating route...</Text>
              </View>
            </Callout>
          )}
        </Marker>

        {destination && (
          <Marker
            coordinate={{
              latitude: destination.latitude,
              longitude: destination.longitude,
            }}
            title={destination.name}
          />
        )}

        {route.length > 0 && (
          <Polyline coordinates={route} strokeColor="#208AEF" strokeWidth={6} />
        )}
      </MapView>

      <TouchableOpacity style={styles.back} onPress={() => router.back()}>
        <ArrowLeft size={24} color="white" />
      </TouchableOpacity>

      <RideSheet
  pickup={pickupCoordinate}
  destination={destination}
  onRequestRide={(ride) => {
    console.log("Selected ride:", ride);
  }}
/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#050A10" },
  map: { flex: 1 },
  back: {
    position: "absolute",
    top: 55,
    left: 20,
    backgroundColor: "#111820",
    width: 45,
    height: 45,
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 10,
  },
  bubble: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#111820",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 18,
    gap: 8,
  },
  bubbleText: {
    color: "white",
    fontWeight: "600",
    fontSize: 13,
  },
 mapSelectionBar: {
  position: "absolute",
  left: 0,
  right: 0,
  bottom: 0,
  width: "100%",
  paddingTop: 14,
  paddingBottom: 34,
  backgroundColor: "#050A10",
  borderTopLeftRadius: 24,
  borderTopRightRadius: 24,
},

mapSelectionContent: {
  flexDirection: "row",
  paddingHorizontal: 16,
  gap: 12,
},

cancelButton: {
  flex: 1,
  height: 56,
  borderRadius: 16,
  backgroundColor: "#1B232D",
  justifyContent: "center",
  alignItems: "center",
},

useButton: {
  flex: 2,
  height: 56,
  borderRadius: 16,
  backgroundColor: "#208AEF",
  justifyContent: "center",
  alignItems: "center",
},

cancelText: {
  color: "#FFF",
  fontSize: 16,
  fontWeight: "600",
},  

useText: {
  color: "#FFF",
  fontSize: 16,
  fontWeight: "700",
},
});
