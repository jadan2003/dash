import React, { useEffect, useRef, useState } from "react";
import { StyleSheet } from "react-native";
import MapView, {
  Marker,
  Polyline,
  Region,
  LatLng,
} from "react-native-maps";
import * as Location from "expo-location";
import polyline from "@mapbox/polyline";

import { useDestination } from "../context/DestinationContext";
import { getRoute } from "../services/RouteService";

export default function Map() {
  const mapRef = useRef<MapView>(null);

  const [location, setLocation] =
    useState<Location.LocationObject | null>(null);

  const [route, setRoute] = useState<LatLng[]>([]);

  const { destination } = useDestination();

  useEffect(() => {
    async function getCurrentLocation() {
      const { status } =
        await Location.requestForegroundPermissionsAsync();

      if (status !== "granted") return;

      const currentLocation =
        await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.High,
        });

      setLocation(currentLocation);

      const region: Region = {
        latitude: currentLocation.coords.latitude,
        longitude: currentLocation.coords.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      };

      mapRef.current?.animateToRegion(region, 1000);
    }

    getCurrentLocation();
  }, []);

  useEffect(() => {
    async function loadRoute() {
      if (!location || !destination) {
        setRoute([]);
        return;
      }

      const result = await getRoute(
        {
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
        },
        {
          latitude: destination.latitude,
          longitude: destination.longitude,
        }
      );

      if (!result) return;

      const decoded = polyline.decode(result.polyline);

      const coordinates: LatLng[] = decoded.map(
        ([latitude, longitude]) => ({
          latitude,
          longitude,
        })
      );

      setRoute(coordinates);

      // Wait until Polyline has rendered
      requestAnimationFrame(() => {
        setTimeout(() => {
          mapRef.current?.fitToCoordinates(
            [
              {
                latitude: location.coords.latitude,
                longitude: location.coords.longitude,
              },
              {
                latitude: destination.latitude,
                longitude: destination.longitude,
              },
            ],
            {
              edgePadding: {
                top: 180,
                right: 120,
                bottom: 380,
                left: 120,
              },
              animated: true,
            }
          );
        }, 250);
      });
    }

    loadRoute();
  }, [location, destination]);

  return (
    <MapView
      ref={mapRef}
      style={styles.map}
      provider="google"
      showsUserLocation
      showsMyLocationButton
      initialRegion={{
        latitude: location?.coords.latitude || -1.0474423,
        longitude: location?.coords.longitude || 37.091958,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      }}
    >
      {destination && (
        <Marker
          coordinate={{
            latitude: destination.latitude,
            longitude: destination.longitude,
          }}
          title={destination.name}
          description={destination.address}
        />
      )}

      {route.length > 0 && (
        <Polyline
          coordinates={route}
          strokeColor="#208AEF"
          strokeWidth={6}
          lineCap="round"
          lineJoin="round"
        />
      )}
    </MapView>
  );
}

const styles = StyleSheet.create({
  map: {
    flex: 1,
  },
});