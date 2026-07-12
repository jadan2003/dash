import React, {
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { BackHandler } from "react-native";

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  FlatList,
  Modal,
  Platform,
  Keyboard,
  TouchableWithoutFeedback,
} from "react-native";

import {
  GooglePlacesAutocomplete,
} from "react-native-google-places-autocomplete";

import AsyncStorage from "@react-native-async-storage/async-storage";

import * as Location from "expo-location";

import {
  ArrowLeft,
  Clock3,
  Crosshair,
  MapPin,
  Search,
} from "lucide-react-native";

import MapView from "react-native-maps";

import { router } from "expo-router";

import {
  BottomSheetModal,
  BottomSheetModalProvider,
  BottomSheetBackdrop,
  BottomSheetView,
} from "@gorhom/bottom-sheet";
import { useDestination } from "../context/DestinationContext";

const GOOGLE_KEY =
  process.env.EXPO_PUBLIC_GOOGLE_MAPS_KEY;

const RECENTS_KEY = "dash_recent_places";

interface RecentPlace {
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  distanceKm?: number;
}

export default function SearchLocation() {
  const googleRef =
    useRef<React.ComponentRef<typeof GooglePlacesAutocomplete> | null>(null);

  const mapRef = useRef<MapView | null>(null);

  const {
  setDestination,
  setPickup,
} = useDestination();

  const [pickupName, setPickupName] =
    useState("Current Location");

  const [pickupCoords, setPickupCoords] =
    useState<{
      latitude: number;
      longitude: number;
    } | null>(null);

  const [loadingLocation, setLoadingLocation] =
    useState(true);

  const [recentPlaces, setRecentPlaces] =
    useState<RecentPlace[]>([]);

  const [mapModalVisible, setMapModalVisible] = useState(false);

  const [isPickupSheetOpen, setIsPickupSheetOpen] = useState(false);

  const bottomSheetRef = useRef<BottomSheetModal>(null);

const snapPoints = useMemo(
  () => ["38%", "90%"],
  []
);

  // map picker state
  const [mapRegion, setMapRegion] = useState({
  latitude: -1.286389,
  longitude: 36.817223,
  latitudeDelta: 0.01,
  longitudeDelta: 0.01,
});

const mapRegionRef = useRef(mapRegion);

const [selectedAddress, setSelectedAddress] = useState("");
const reverseTimeoutRef = useRef<number | null>(null);
  useEffect(() => {
    initialize();
  }, []);

  useEffect(() => {
    if (pickupCoords) {
      setMapRegion((r) => ({
        ...r,
        latitude: pickupCoords.latitude,
        longitude: pickupCoords.longitude,
      }));
    }
  }, [pickupCoords]);

  useEffect(() => {
  const subscription = BackHandler.addEventListener(
    "hardwareBackPress",
    () => {
      if (isPickupSheetOpen) {
        bottomSheetRef.current?.close();
        return true;
      }

      return false;
    }
  );

  return () => subscription.remove();
}, [isPickupSheetOpen]);

  async function initialize() {
    await Promise.all([
      loadCurrentLocation(),
      loadRecentPlaces(),
    ]);
  }

  async function loadRecentPlaces() {
    try {
      const saved =
        await AsyncStorage.getItem(
          RECENTS_KEY
        );

      if (saved) {
        setRecentPlaces(JSON.parse(saved));
      }
    } catch {}
  }

  async function saveRecentPlace(
    place: RecentPlace
  ) {
    try {
      const updated = [
        place,
        ...recentPlaces.filter(
          p =>
            p.address !== place.address
        ),
      ].slice(0, 8);

      setRecentPlaces(updated);

      await AsyncStorage.setItem(
        RECENTS_KEY,
        JSON.stringify(updated)
      );
    } catch {}
  }

  async function loadCurrentLocation() {
    try {
      setLoadingLocation(true);

      const { status } =
        await Location.requestForegroundPermissionsAsync();

      if (status !== "granted") {
        setLoadingLocation(false);
        return;
      }

      const current =
        await Location.getCurrentPositionAsync({
          accuracy:
            Location.Accuracy.High,
        });

      setPickupCoords({
        latitude:
          current.coords.latitude,
        longitude:
          current.coords.longitude,
      });

      // center map on actual user location if map available
      const region = {
        latitude: current.coords.latitude,
        longitude: current.coords.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      };
      setMapRegion(region);
      mapRef.current?.animateToRegion(region, 350);

      const reverse =
        await Location.reverseGeocodeAsync({
          latitude:
            current.coords.latitude,
          longitude:
            current.coords.longitude,
        });

      if (reverse.length > 0) {
        const place = reverse[0];

        const title =
          place.name ||
          place.street ||
          "Current Location";

        const city =
          place.city ||
          place.subregion ||
          "";

        setPickupName(
          city
            ? `${title}, ${city}`
            : title
        );

        setPickup({
  name: city
    ? `${title}, ${city}`
    : title,
  address: city
    ? `${title}, ${city}`
    : title,
  latitude: current.coords.latitude,
  longitude: current.coords.longitude,
});

      }
    } finally {
      setLoadingLocation(false);
    }
  }

  function openChooseOnMap() {
    // center map on current pickup coords if available
    if (pickupCoords) {
      setMapRegion((r) => ({
        ...r,
        latitude: pickupCoords.latitude,
        longitude: pickupCoords.longitude,
      }));
      // ensure reverse-geocoded address shows immediately
      reverseGeocodeAt(
        pickupCoords.latitude,
        pickupCoords.longitude
      );
mapRef.current?.animateToRegion(
  {
    latitude: pickupCoords.latitude,
    longitude: pickupCoords.longitude,
    latitudeDelta: mapRegionRef.current.latitudeDelta,
    longitudeDelta: mapRegionRef.current.longitudeDelta,
  },
  350
);
    }
    setMapModalVisible(true);
  }

  function openPickupMenu() {
  Keyboard.dismiss();

  requestAnimationFrame(() => {
    bottomSheetRef.current?.present();
  });
}

  function renderRecent({
    item,
  }: {
    item: RecentPlace;
  }) {
    return (
      <TouchableOpacity
        style={styles.recentRow}
        onPress={() => {
          setDestination(item);

          router.push(
            "/ride-preview"
          );
        }}
      >
        <View
          style={
            styles.recentIcon
          }
        >
          <Clock3
            size={18}
            color="#AEB4B9"
          />
        </View>

        <View
          style={{
            flex: 1,
          }}
        >
          <Text
            style={
              styles.recentTitle
            }
            numberOfLines={1}
          >
            {item.name}
          </Text>

          <Text
            style={
              styles.recentAddress
            }
            numberOfLines={1}
          >
            {item.address}
          </Text>
        </View>
      </TouchableOpacity>
    );
  }

 async function reverseGeocodeAt(lat: number, lng: number) {
  try {
    const rev = await Location.reverseGeocodeAsync({
      latitude: lat,
      longitude: lng,
    });

    const p = rev[0];

    if (!p) {
      return "Unknown location";
    }

    const title = p.name || p.street || "Selected location";
    const city = p.city || p.subregion || "";

    const address = city
      ? `${title}, ${city}`
      : title;

    setSelectedAddress(address);

    return address;
  } catch {
    return "Unknown location";
  }
}

function onRegionChangeComplete(region: any) {
  mapRegionRef.current = region;

  if (reverseTimeoutRef.current) {
    clearTimeout(reverseTimeoutRef.current);
  }

  reverseTimeoutRef.current = setTimeout(async () => {
  const address = await reverseGeocodeAt(
    region.latitude,
    region.longitude
  );

    setPickup({
  name: address,
  address,
  latitude: region.latitude,
  longitude: region.longitude,
});

setPickupName(address);

setPickupCoords({
  latitude: region.latitude,
  longitude: region.longitude,
});

setMapModalVisible(false);
  }, 800) as unknown as number;
}

  return (
  <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.back}
          onPress={() =>
            router.back()
          }
        >
          <ArrowLeft
            size={21}
            color="white"
          />
        </TouchableOpacity>

        <Text
          style={styles.headerTitle}
        >
          Plan your trip
        </Text>

        <View
          style={{
            width: 42,
          }}
        />
      </View>

      <TouchableOpacity
  style={styles.currentLocationButton}
  activeOpacity={0.9}
  onPress={openPickupMenu}
>
  <View style={styles.pickupContent}>

    <View style={styles.pickupLeft}>

      <View style={styles.greenDot} />

      <View style={styles.pickupTextContainer}>

        <Text style={styles.pickupLabel}>
          {pickupName === "Current Location" ||
          pickupName.includes("Current")
            ? "Current Location"
            : "Pickup"}
        </Text>

        <Text
          style={styles.pickupAddress}
          numberOfLines={1}
          ellipsizeMode="tail"
        >
          {loadingLocation
            ? "Loading..."
            : pickupName}
        </Text>

      </View>

    </View>

    <TouchableOpacity
      onPress={openPickupMenu}
      hitSlop={{
        top: 15,
        bottom: 15,
        left: 15,
        right: 15,
      }}
    >
      <Text style={styles.pickupArrow}>
  ▲
</Text>
    </TouchableOpacity>

  </View>
</TouchableOpacity>


      <Text
        style={[
          styles.label,
          {
            marginTop: 22,
          },
        ]}
      >
        Destination
      </Text>
      <View style={styles.searchContainer}>

        <GooglePlacesAutocomplete
          ref={googleRef}
          placeholder="Where are you going?"
          fetchDetails
          debounce={400}
          keyboardShouldPersistTaps="handled"
          enablePoweredByContainer={false}
          query={{
            key: GOOGLE_KEY,
            language: "en",
          }}
          textInputProps={{
            placeholderTextColor: "white",
            style: { color: "white", paddingLeft: 50 },
          }}
          onPress={async (data, details = null) => {
            if (!details?.geometry?.location) return;

            const lat = details.geometry.location.lat;
            const lng = details.geometry.location.lng;

            const place: RecentPlace = {
              name:
                data.structured_formatting?.main_text ??
                data.description,
              address: data.description,
              latitude: lat,
              longitude: lng,
            };

            // compute distance
            let distanceKm = 0;
            if (pickupCoords) {
              const toRad = (v: number) => (v * Math.PI) / 180;
              const R = 6371; // km
              const dLat = toRad(place.latitude - pickupCoords.latitude);
              const dLon = toRad(place.longitude - pickupCoords.longitude);
              const a =
                Math.sin(dLat / 2) * Math.sin(dLat / 2) +
                Math.cos(toRad(pickupCoords.latitude)) *
                  Math.cos(toRad(place.latitude)) *
                  Math.sin(dLon / 2) * Math.sin(dLon / 2);
              const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
              distanceKm = Math.round(R * c * 10) / 10;
              place.distanceKm = distanceKm;
            }

            await saveRecentPlace(place);

            setDestination(place);

            router.push("/ride-preview");
          }}
          styles={{
            container: {
              flex: 0,
            },

            textInputContainer: {
              backgroundColor: "#111820",
              borderRadius: 18,
              paddingHorizontal: 8,
              height: 56,
              alignItems: "center",
            },

            textInput: {
              backgroundColor: "#111820",
              color: "white",
              height: 56,
              fontSize: 13,
              marginTop: Platform.OS === "android" ? 1 : 0,
            },

            listView: {
              marginTop: 12,
              backgroundColor: "#111820",
              borderRadius: 18,
              overflow: "hidden",
            },

            row: {
              paddingVertical: 15,
              paddingHorizontal: 18,
              backgroundColor: "#111820",
            },

            description: {
              color: "white",
              fontSize: 14,
            },

            separator: {
              backgroundColor: "#202731",
            },
          }}
          renderLeftButton={() => (
            <View style={styles.searchIcon}>
              <Search
                size={18}
                color="#AEB4B9"
              />
            </View>
          )}
        />

      </View>

      <Modal visible={mapModalVisible} animationType="fade">
        <View style={styles.mapModalContainer}>
          <View style={styles.mapTop}>
            <GooglePlacesAutocomplete
              placeholder="Search on map"
              fetchDetails
              debounce={400}
              enablePoweredByContainer={false}
              query={{
                key: GOOGLE_KEY,
                language: "en",
              }}
              textInputProps={{
                placeholderTextColor: "white",
                style: { color: "white", paddingLeft: 50, height: 56 },
              }}
              onPress={(data, details = null) => {
                if (!details?.geometry?.location) return;
                const lat = details.geometry.location.lat;
                const lng = details.geometry.location.lng;
                const region = {
  ...mapRegionRef.current,
  latitude: lat,
  longitude: lng,
};

mapRegionRef.current = region;
                setMapRegion(region);
                mapRef.current?.animateToRegion(region, 350);
                reverseGeocodeAt(lat, lng);
              }}
              styles={{
                container: { flex: 0, width: "100%" },
                textInputContainer: {
                  backgroundColor: "#111820",
                  borderRadius: 18,
                  paddingHorizontal: 8,
                  height: 56,
                },
                textInput: {
                  backgroundColor: "#111820",
                  color: "white",
                  height: 48,
                  fontSize: 13,
                },
                listView: {
                  backgroundColor: "#111820",
                },
                row: {
                  backgroundColor: "#111820",
                },
                description: {
                  color: "white",
                },
              }}
            />
          </View>

          <MapView
            ref={(r) => {
              mapRef.current = r;
            }}
            style={styles.map}
            initialRegion={mapRegion}
            onRegionChangeComplete={onRegionChangeComplete}
            mapPadding={{
              top: 120,
              bottom: 220,
              left: 20,
              right: 20,
            }}
            showsUserLocation
            showsMyLocationButton={false}
            showsCompass={false}
            rotateEnabled={false}
          />

          <View style={styles.mapCenterPin}>
            <MapPin size={28} color="#00D26A" />
          </View>

          <TouchableOpacity
            style={styles.fabCurrent}
            onPress={() => {
              if (!pickupCoords) return;
              const region = {
                ...mapRegionRef.current,
                latitude: pickupCoords.latitude,
                longitude: pickupCoords.longitude,
              };
              setMapRegion(region);
              mapRef.current?.animateToRegion(region, 350);
              reverseGeocodeAt(region.latitude, region.longitude);
            }}
          >
            <Crosshair size={16} color="#00D26A" />
          </TouchableOpacity>

        </View>
      </Modal>

      {recentPlaces.length > 0 && (
        <>
          <Text style={styles.sectionTitle}>
            Recent
          </Text>

          <FlatList
            data={recentPlaces}
            keyExtractor={(item) => item.address}
            renderItem={renderRecent}
            scrollEnabled={false}
          />
        </>
      )}
    
    <BottomSheetModal
  ref={bottomSheetRef}
  onChange={(index) => {
    setIsPickupSheetOpen(index >= 0);
  }}
  snapPoints={snapPoints}
  enablePanDownToClose
  enableDynamicSizing={false}
  overDragResistanceFactor={2.5}
  enableContentPanningGesture
  enableHandlePanningGesture
  animateOnMount
  backgroundStyle={{
    backgroundColor: "#111820",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
  }}
  handleIndicatorStyle={{
    backgroundColor: "#3B434B",
    width: 45,
  }}
  backdropComponent={(props) => (
    <BottomSheetBackdrop
      {...props}
      appearsOnIndex={0}
      disappearsOnIndex={-1}
      opacity={0.5}
      pressBehavior="close"
    />
  )}
>
  <BottomSheetView
    style={{
      paddingHorizontal: 20,
      paddingVertical: 10,
    }}
  >
<GooglePlacesAutocomplete
  placeholder="Search pickup location"

  fetchDetails
  debounce={400}
  keyboardShouldPersistTaps="handled"
  enablePoweredByContainer={false}
  query={{
    key: GOOGLE_KEY,
    language: "en",
  }}
textInputProps={{
  placeholderTextColor: "#AEB4B9",
  style: {
    color: "white",
    paddingLeft: 50,
  },

  onFocus: () => {
    bottomSheetRef.current?.snapToIndex(1);
  },
}}
  onPress={(data, details = null) => {
    if (!details?.geometry?.location) return;

    setPickupCoords({
  latitude: details.geometry.location.lat,
  longitude: details.geometry.location.lng,
});

setPickupName(data.description);

setPickup({
  name:
    data.structured_formatting?.main_text ??
    data.description,
  address: data.description,
  latitude: details.geometry.location.lat,
  longitude: details.geometry.location.lng,
});

bottomSheetRef.current?.snapToIndex(0);
  }}
  styles={{
    container: {
      flex: 1,
      marginBottom: 14,
    },

    textInputContainer: {
      backgroundColor: "#1A222C",
      borderRadius: 16,
      height: 54,
    },

    textInput: {
      backgroundColor: "#1A222C",
      color: "white",
      height: 54,
      fontSize: 15,
    },

    listView: {
      backgroundColor: "#111820",
      borderRadius: 16,
      marginTop: 10,
      maxHeight: 450,
    },

    row: {
      backgroundColor: "#111820",
      paddingVertical: 15,
    },

    description: {
      color: "white",
    },
  }}
  renderLeftButton={() => (
    <View
      style={{
        position: "absolute",
        left: 18,
        top: 18,
        zIndex: 100,
      }}
    >
      <Search
        size={18}
        color="#AEB4B9"
      />
    </View>
  )}
/>

    <TouchableOpacity
      style={styles.dropdownItem}
      onPress={() => {
        bottomSheetRef.current?.close();
        openChooseOnMap();
      }}
    >
      <MapPin
        size={18}
        color="#AEB4B9"
      />

      <Text style={styles.dropdownText}>
        Choose on Map
      </Text>
    </TouchableOpacity>
  </BottomSheetView>
</BottomSheetModal>

    </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#050A10",
    paddingHorizontal: 20,
  },

  header: {
    marginTop: 58,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },

  back: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#111820",
    justifyContent: "center",
    alignItems: "center",
  },

  headerTitle: {
    color: "white",
    fontSize: 20,
    fontWeight: "700",
  },

  label: {
    color: "#8F99A5",
    fontSize: 12,
    marginBottom: 8,
    fontWeight: "600",
  },

  searchContainer: {
    marginTop: 6,
  },

  searchIcon: {
    position: "absolute",
    left: 18,
    top: 17,
    zIndex: 10,
  },

currentLocationButton: {
  backgroundColor: "#111820",
  borderRadius: 18,
  marginTop: 12,
  paddingHorizontal: 18,
  paddingVertical: 16,
},

pickupContent: {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
},

pickupLeft: {
  flex: 1,
  flexDirection: "row",
  alignItems: "center",
  minWidth: 0,
},

greenDot: {
  width: 10,
  height: 10,
  borderRadius: 5,
  backgroundColor: "#00D26A",
  marginRight: 14,
},

pickupTextContainer: {
  flex: 1,
  minWidth: 0,
},

pickupLabel: {
  color: "#00D26A",
  fontSize: 13,
  fontWeight: "700",
},

pickupAddress: {
  color: "#FFFFFF",
  fontSize: 15,
  fontWeight: "600",
  marginTop: 3,
},

pickupArrow: {
  color: "#AEB4B9",
  fontSize: 16,
},

pickupDropdown: {
  marginTop: 8,
  backgroundColor: "#111820",
  borderRadius: 18,
  overflow: "hidden",
},

dropdownItem: {
  flexDirection: "row",
  alignItems: "center",
  paddingHorizontal: 18,
  paddingVertical: 16,
},

dropdownText: {
  color: "#FFFFFF",
  fontSize: 15,
  marginLeft: 14,
},

mapButton: {
  height: 54,
  backgroundColor: "#111820",
  borderRadius: 16,
  marginTop: 12,
  flexDirection: "row",
  alignItems: "center",
  paddingHorizontal: 18,
},

  mapButtonText: {
    color: "white",
    marginLeft: 12,
    fontSize: 14,
    fontWeight: "600",
  },

  sectionTitle: {
    color: "white",
    fontSize: 14,
    fontWeight: "700",
    marginTop: 24,
    marginBottom: 12,
  },

  recentRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#141B24",
  },

  recentIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#111820",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },

  recentTitle: {
    color: "white",
    fontSize: 13,
    fontWeight: "600",
  },

  recentAddress: {
    color: "#7E8893",
    marginTop: 2,
    fontSize: 12,
  },

  // map modal styles
  mapModalContainer: {
    flex: 1,
    backgroundColor: "#050A10",
  },

  mapTop: {
    paddingTop: Platform.OS === "android" ? 24 : 56,
    paddingHorizontal: 16,
    paddingBottom: 8,
    backgroundColor: "#050A10",
  },

  map: {
    flex: 1,
  },

  mapCenterPin: {
    position: "absolute",
    top: "45%",
    left: "50%",
    marginLeft: -14,
    marginTop: -28,
    zIndex: 10,
    elevation: 10,
  },

  fabCurrent: {
    position: "absolute",
    right: 20,
    top: Platform.OS === "android" ? 96 : 120,
    backgroundColor: "#0B1116",
    borderRadius: 26,
    padding: 12,
    zIndex: 12,
  },

  mapBottomCard: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "#0B1116",
     borderTopLeftRadius: 24,
  borderTopRightRadius: 24,
  paddingHorizontal: 20,
  paddingTop: 16,
  paddingBottom: 34,
  },

  mapAddress: {
    color: "white",
    fontSize: 14,
    fontWeight: "600",
  },

  cancelText: {
    color: "#AEB4B9",
    fontSize: 13,
  },

  useButton: {
    backgroundColor: "#00D26A",
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },

  useButtonText: {
    color: "#04120A",
    fontWeight: "700",
  },



});