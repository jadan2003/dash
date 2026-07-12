import React from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import {
  BadgeCheck,
  Bell,
  Clock3,
  Search,
  ShieldCheck,
  User,
} from "lucide-react-native";

import BottomNav from "@/components/BottomNav";

import RideImage from "@/assets/services/ride.png";
import TukTukImage from "@/assets/services/tuktuk.png";
import BodaImage from "@/assets/services/boda.png";
import ParcelImage from "@/assets/services/parcel.png";
import FoodImage from "@/assets/services/food.png";
import GroceriesImage from "@/assets/services/groceries.png";
import ShoppingImage from "@/assets/services/shopping.png";
import WaterImage from "@/assets/services/water.png";
import ButchersImage from "@/assets/services/butchers.png";
import PharmacyImage from "@/assets/services/pharmacy.png";
import LocalBusinessesImage from "@/assets/services/local businesses.png";
import GiftsImage from "@/assets/services/gifts.png";
import GasImage from "@/assets/services/gas.png";
import HeroServicesImage from "@/assets/services/hero-services.png";

const SERVICE_IMAGES = {
  ride: RideImage,
  tuktuk: TukTukImage,
  boda: BodaImage,
  parcel: ParcelImage,
  food: FoodImage,
  groceries: GroceriesImage,
  shopping: ShoppingImage,
  water: WaterImage,
  butchers: ButchersImage,
  pharmacy: PharmacyImage,
  localBusinesses: LocalBusinessesImage,
  gifts: GiftsImage,
  gas: GasImage,
} as const;

type ServiceIcon = React.ComponentType<{ size?: number; color?: string; strokeWidth?: number }>;

type ServiceItem = {
  id: string;
  title: string;
  subtitle: string;
  image?: any;
  icon?: ServiceIcon;
  route?: string;
};

type SectionConfig = {
  id: string;
  title: string;
  items: ServiceItem[];
};

const transportItems: ServiceItem[] = [
  { id: "ride", title: "Ride", subtitle: "Book a ride", image: SERVICE_IMAGES.ride, route: "/search-location" },
  { id: "tuktuk", title: "Tuk Tuk", subtitle: "Get around", image: SERVICE_IMAGES.tuktuk, route: "/search-location" },
  { id: "boda", title: "Boda Boda", subtitle: "Quick & easy", image: SERVICE_IMAGES.boda, route: "/search-location" },
  { id: "parcel", title: "Parcel", subtitle: "Send anything", image: SERVICE_IMAGES.parcel },
];

const foodItems: ServiceItem[] = [
  { id: "food", title: "Food", subtitle: "Order meals", image: SERVICE_IMAGES.food },
  { id: "groceries", title: "Groceries", subtitle: "Shop essentials", image: SERVICE_IMAGES.groceries },
  { id: "shopping", title: "Shopping", subtitle: "Shop & deliver", image: SERVICE_IMAGES.shopping },
  { id: "water", title: "Water", subtitle: "Fresh & clean", image: SERVICE_IMAGES.water },
];

const butcheriesItem: ServiceItem = {
  id: "butcheries",
  title: "Butcheries",
  subtitle: "Fresh meat",
  image: SERVICE_IMAGES.butchers,
};

const essentialsItems: ServiceItem[] = [
  { id: "pharmacy", title: "Pharmacy", subtitle: "Health & meds", image: SERVICE_IMAGES.pharmacy },
  { id: "local-businesses", title: "Local Businesses", subtitle: "Shop local", image: SERVICE_IMAGES.localBusinesses },
  { id: "gifts", title: "Gifts & More", subtitle: "Send happiness", image: SERVICE_IMAGES.gifts },
  { id: "gas", title: "Gas", subtitle: "Buy gas", image: SERVICE_IMAGES.gas },
];

const sections: SectionConfig[] = [
  { id: "transport", title: "Transport", items: transportItems },
  { id: "food", title: "Food & Groceries", items: foodItems },
  { id: "essentials", title: "Everyday Essentials", items: essentialsItems },
];

const trustItems = [
  {
    icon: ShieldCheck,
    title: "Safe & Reliable",
    subtitle: "Your safety is our priority.",
  },
  {
    icon: Clock3,
    title: "On Time",
    subtitle: "Quick pickups & timely delivery.",
  },
  {
    icon: BadgeCheck,
    title: "Best Prices",
    subtitle: "Affordable services, always.",
  },
];

function ServiceCard({
  item,
  cardWidth,
  onPress,
}: {
  item: ServiceItem;
  cardWidth: number;
  onPress?: () => void;
}) {
  const imageWidth = Math.max(44, Math.min(cardWidth * 0.9, 68 ));
  const imageHeight = Math.max(30, Math.min(cardWidth * 0.6, 48));

  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.card, { width: cardWidth }, pressed && styles.cardPressed]}>
      <View style={styles.cardImageWrap}>
        {item.image ? (
          <Image
            source={item.image}
            resizeMode="contain"
            style={{ width: imageWidth, height: imageHeight }}
          />
        ) : item.icon ? (
          <View style={styles.iconTile}>
            <item.icon size={24} color="#E8ECF1" strokeWidth={1.9} />
          </View>
        ) : null}
      </View>

      <Text style={styles.cardTitle} numberOfLines={1}>
        {item.title}
      </Text>
      <Text style={styles.cardSubtitle} numberOfLines={1}>
        {item.subtitle}
      </Text>
    </Pressable>
  );
}

function SectionHeader({
  title,
  canExpand,
  onPress,
}: {
  title: string;
  canExpand: boolean;
  onPress?: () => void;
}) {
  return (
    <View style={styles.sectionHeaderRow}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <Pressable
        onPress={canExpand ? onPress : undefined}
        hitSlop={10}
        style={({ pressed }) => [pressed && canExpand && styles.seeAllPressed]}
      >
        <Text style={styles.seeAllText}>See all</Text>
      </Pressable>
    </View>
  );
}

function TrustCard({
  icon: Icon,
  title,
  subtitle,
}: {
  icon: React.ComponentType<any>;
  title: string;
  subtitle: string;
}) {
  return (
    <View style={styles.trustCard}>
      <View style={styles.trustIconCircle}>
        <Icon size={18} color="#DCE1E8" strokeWidth={2} />
      </View>
      <View style={styles.trustTextWrap}>
        <Text style={styles.trustTitle} numberOfLines={1}>
          {title}
        </Text>
        <Text style={styles.trustSubtitle} numberOfLines={2}>
          {subtitle}
        </Text>
      </View>
    </View>
  );
}

export default function ServicesScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const isTablet = width >= 768;

  const sidePadding = isTablet ? Math.min(Math.max(width * 0.05, 28), 52) : 18;
  const contentWidth = width - sidePadding * 2;
  const heroHeight = isTablet
    ? Math.min(Math.max(width * 0.2, 180), 240)
    : Math.min(Math.max(width * 0.46, 150), 190);
  const searchHeight = isTablet ? 82 : 52;
  const trustHeight = isTablet ? 100 : 78;

  const navigateToSearch = () => {
    router.push("/search-location");
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <StatusBar barStyle="light-content" backgroundColor="#05070A" />
      <View style={styles.root}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.scrollContent,
            {
              paddingHorizontal: sidePadding,
              paddingBottom: insets.bottom + 104,
            },
          ]}
        >
          <View style={styles.headerRow}>
            <View style={styles.headerTextWrap}>
              <Text style={styles.headerTitle}>Services</Text>
              <Text style={styles.headerSubtitle}>Everything you need, in one place.</Text>
            </View>

            <View style={styles.headerActions}>
              <View style={styles.avatarWrap}>
                <View style={styles.avatarPlaceholder}>
                  <User size={22} color="#D9DEE5" strokeWidth={1.8} />
                </View>
              </View>

              <Pressable style={styles.bellButton}>
                <Bell size={17} color="#ECF0F4" strokeWidth={2} />
                <View style={styles.badgeDot} />
              </Pressable>
            </View>
          </View>

          <View style={[styles.searchBar, { height: searchHeight, marginTop: 16, paddingHorizontal: 16 }]}>
            <Search size={22} color="#F5F7FA" strokeWidth={2.2} />
            <Text style={styles.searchPlaceholder}>What would you like to do?</Text>
          </View>

          <View style={[styles.heroCard, { height: heroHeight, marginTop: 14 }]}>
            <View style={styles.heroInner}>
              <View style={styles.heroCopyWrap}>
                <Text style={styles.heroTitle}>
                  Move. Eat. Send.{`\n`}We've got you.
                </Text>
                <Text style={styles.heroSubtitle}>
                  Fast, reliable and safe{`\n`}services across Isiolo.
                </Text>
              </View>

             <View style={styles.heroVisualWrap}>
  <Image
    source={HeroServicesImage}
    resizeMode="contain"
    style={styles.heroServicesImage}
  />
</View>
            </View>
          </View>

          {sections.map((section, index) => {
            const gap = 8;

            if (section.id === "food") {
              const firstRowItems = section.items;
              const cardWidth = Math.floor((contentWidth - 3 * gap) / 4);

              return (
                <View key={section.id} style={{ marginTop: index === 0 ? 16 : 16 }}>
                  <SectionHeader title={section.title} canExpand={false} />
                  <View style={styles.serviceRow}>
                    {firstRowItems.map((item, itemIndex) => (
                      <View
                        key={item.id}
                        style={{
                          width: cardWidth,
                          marginRight: itemIndex === firstRowItems.length - 1 ? 0 : gap,
                        }}
                      >
                        <ServiceCard item={item} cardWidth={cardWidth} onPress={item.route ? navigateToSearch : undefined} />
                      </View>
                    ))}
                  </View>

                  <View style={[styles.serviceRow, { marginTop: 8 }]}>
                    <View style={{ width: cardWidth }}>
                      <ServiceCard item={butcheriesItem} cardWidth={cardWidth} onPress={navigateToSearch} />
                    </View>
                  </View>
                </View>
              );
            }

            const cardWidth = Math.floor((contentWidth - (section.items.length - 1) * gap) / section.items.length);

            return (
              <View key={section.id} style={{ marginTop: index === 0 ? 16 : 16 }}>
                <SectionHeader title={section.title} canExpand={false} />
                <View style={styles.serviceRow}>
                  {section.items.map((item, itemIndex) => (
                    <View
                      key={item.id}
                      style={{
                        width: cardWidth,
                        marginRight: itemIndex === section.items.length - 1 ? 0 : gap,
                      }}
                    >
                      <ServiceCard item={item} cardWidth={cardWidth} onPress={item.route ? navigateToSearch : undefined} />
                    </View>
                  ))}
                </View>
              </View>
            );
          })}

          <View style={[styles.trustStrip, { marginTop: 14, height: trustHeight }]}>
            {trustItems.map((item, idx) => (
              <React.Fragment key={item.title}>
                <TrustCard icon={item.icon} title={item.title} subtitle={item.subtitle} />
                {idx < trustItems.length - 1 ? <View style={styles.trustDivider} /> : null}
              </React.Fragment>
            ))}
          </View>
        </ScrollView>

        <BottomNav />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#05070A",
  },
  root: {
    flex: 1,
    backgroundColor: "#05070A",
  },
  scrollContent: {
    paddingTop: 0,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  headerTextWrap: {
    flex: 1,
    paddingRight: 14,
  },
  headerTitle: {
    color: "#F7F8FA",
    letterSpacing: -1.35,
    fontWeight: "800",
    fontSize: 32,
    lineHeight: 36,
  },
  headerSubtitle: {
    marginTop: 4,
    color: "#8E95A1",
    fontWeight: "400",
    fontSize: 14,
    lineHeight: 18,
  },
  heroServicesImage: {
  position: "absolute",
  right: -75,
  bottom: -100,
  width: "170%",
  height: "170%",
},
  headerActions: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatarWrap: {
    width: 46,
    height: 46,
    borderRadius: 23,
    overflow: "hidden",
    backgroundColor: "#131820",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    marginRight: 12,
  },
  avatarPlaceholder: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#1A2028",
  },
  bellButton: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(18, 23, 30, 0.92)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
  },
  badgeDot: {
    position: "absolute",
    top: 19,
    right: 18,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#FFBE1A",
  },
  searchBar: {
    backgroundColor: "#11161D",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.04)",
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 18,
  },
  searchPlaceholder: {
    color: "#8D95A2",
    fontWeight: "400",
    fontSize: 15,
    lineHeight: 18,
    marginLeft: 12,
  },
  heroCard: {
    overflow: "hidden",
    backgroundColor: "#0C1016",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.03)",
  },
  heroInner: {
    flex: 1,
    backgroundColor: "#0E1319",
    flexDirection: "row",
    position: "relative",
  },
  heroCopyWrap: {
    width: "48%",
    paddingLeft: 16,
    paddingTop: 18,
    zIndex: 3,
  },
  heroTitle: {
    color: "#F6F7FA",
    letterSpacing: -0.4,
    fontWeight: "800",
    fontSize: 16,
    lineHeight: 20,
  },
  heroSubtitle: {
    color: "#A8B0BB",
    fontWeight: "400",
    fontSize: 11,
    lineHeight: 14,
    marginTop: 10,
  },
  heroVisualWrap: {
    flex: 1,
    overflow: "hidden",
    position: "relative",
    justifyContent: "flex-end",
    alignItems: "flex-end",
  },
  
  sectionHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  sectionTitle: {
    color: "#F3F5F8",
    letterSpacing: -0.2,
    fontWeight: "500",
    fontSize: 18,
    lineHeight: 22,
  },
  seeAllPressed: {
    opacity: 0.8,
  },
  seeAllText: {
    color: "#8C94A1",
    fontWeight: "400",
    fontSize: 14,
    lineHeight: 18,
  },
  serviceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginTop: 10,
  },
  card: {
    height: 100,
    backgroundColor: "#10151C",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.03)",
    alignItems: "center",
    justifyContent: "flex-start",
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.22,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 1,
    paddingTop: 7,
    paddingBottom: 6,
  },
  cardPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.99 }],
  },
  cardImageWrap: {
    width: "100%",
    height: 38,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  iconTile: {
    width: "72%",
    height: "72%",
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.03)",
  },
  cardTitle: {
    color: "#F6F7FA",
    fontWeight: "500",
    textAlign: "center",
    marginTop: 2,
    fontSize: 14,
    lineHeight: 14,
  },
  cardSubtitle: {
    color: "#8C93A0",
    fontWeight: "400",
    textAlign: "center",
    marginTop: 3,
    fontSize: 10,
    lineHeight: 10,
  },
  trustStrip: {
    backgroundColor: "#10151C",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.03)",
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    borderRadius: 16,
    marginBottom: 4,
  },
  trustCard: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
  },
  trustIconCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#0D1117",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.05)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  trustTextWrap: {
    flex: 1,
  },
  trustTitle: {
    color: "#F4F6FA",
    fontWeight: "500",
    fontSize: 11,
    lineHeight: 13,
  },
  trustSubtitle: {
    marginTop: 4,
    color: "#8B93A0",
    fontWeight: "400",
    fontSize: 9,
    lineHeight: 11,
  },
  trustDivider: {
    width: 1,
    height: 54,
    backgroundColor: "rgba(255,255,255,0.05)",
  },
});
