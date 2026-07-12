import { StyleSheet, View } from "react-native";
import { useEffect, useRef } from "react";
import { router } from "expo-router";
import { useVideoPlayer, VideoView } from "expo-video";
import * as SplashScreen from "expo-splash-screen";

export default function SplashVideo() {
  const isMountedRef = useRef(true);
  const hasNavigatedRef = useRef(false);

  const player = useVideoPlayer(
    require("../../../assets/videos/splash.mp4"),
    (player) => {
      player.loop = false;
      player.play();
    }
  );

  useEffect(() => {
    isMountedRef.current = true;

    const subscription = player.addListener("playToEnd", async () => {
      if (!isMountedRef.current || hasNavigatedRef.current) {
        return;
      }

      hasNavigatedRef.current = true;
      await SplashScreen.hideAsync();

      if (!isMountedRef.current) {
        return;
      }

      router.replace("/onboarding" as const);
    });

    return () => {
      isMountedRef.current = false;
      subscription.remove();
    };
  }, [player]);

  return (
    <View style={styles.container}>
      <VideoView
        player={player}
        style={styles.video}
        nativeControls={false}
        contentFit="cover"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  video: {
    flex: 1,
  },
});