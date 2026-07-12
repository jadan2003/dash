import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ActivityIndicator, Alert, StyleSheet, Text, View } from "react-native";

import * as Linking from "expo-linking";
import { router, useLocalSearchParams } from "expo-router";

import { useAuth } from "@/context/AuthProvider";

type VerificationTokens = {
  accessToken: string;
  refreshToken: string;
  expiresAt: number;
  tokenType: string;
};

type VerificationError = {
  message: string;
};

function readParam(
  params: URLSearchParams,
  key: string,
): string | undefined {
  const value = params.get(key);
  return value && value.length > 0 ? value : undefined;
}

function toNumber(value: string | undefined): number {
  if (!value) {
    return 0;
  }

  const numeric = Number(value);
  return Number.isFinite(numeric) ? numeric : 0;
}

function parseDeepLink(
  url: string,
): { tokens?: VerificationTokens; error?: VerificationError } {
  const [base, fragment = ""] = url.split("#");
  const queryPart = base.includes("?") ? base.slice(base.indexOf("?") + 1) : "";

  const queryParams = new URLSearchParams(queryPart);
  const fragmentParams = new URLSearchParams(fragment);

  const merged = new URLSearchParams();
  for (const [key, value] of queryParams.entries()) {
    merged.set(key, value);
  }
  for (const [key, value] of fragmentParams.entries()) {
    merged.set(key, value);
  }

  const errorDescription =
    readParam(merged, "error_description") ??
    readParam(merged, "error") ??
    undefined;

  if (errorDescription) {
    return {
      error: {
        message: decodeURIComponent(errorDescription.replace(/\+/g, " ")),
      },
    };
  }

  const accessToken = readParam(merged, "access_token");
  const refreshToken = readParam(merged, "refresh_token");

  if (!accessToken || !refreshToken) {
    return {
      error: {
        message: "Invalid verification link. Please request a new verification email.",
      },
    };
  }

  return {
    tokens: {
      accessToken,
      refreshToken,
      expiresAt: toNumber(readParam(merged, "expires_at")),
      tokenType: readParam(merged, "token_type") ?? "bearer",
    },
  };
}

function mapFriendlyError(message: string): string {
  const normalized = message.toLowerCase();

  if (normalized.includes("expired")) {
    return "This verification link has expired. Please request a new one from Login.";
  }

  if (normalized.includes("already") && normalized.includes("verified")) {
    return "This email is already verified. Please log in to continue.";
  }

  if (normalized.includes("network") || normalized.includes("fetch")) {
    return "We could not reach the server. Please check your connection and try again.";
  }

  if (normalized.includes("invalid verification link")) {
    return "Invalid verification link. Please request a fresh verification email.";
  }

  return "Verification failed. Please try again from the login screen.";
}

export default function AuthCallbackScreen() {
  const { completeSessionFromTokens } = useAuth();
  const params = useLocalSearchParams<Record<string, string | string[]>>();
  const urlFromSubscription = Linking.useURL();

  const [processing, setProcessing] = useState(true);

  const startedRef = useRef(false);
  const mountedRef = useRef(true);

  const fallbackUrlFromParams = useMemo(() => {
    const entries = Object.entries(params)
      .map(([key, value]) => [key, Array.isArray(value) ? value[0] : value] as const)
      .filter(([, value]) => typeof value === "string" && value.length > 0)
      .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value ?? "")}`);

    if (entries.length === 0) {
      return undefined;
    }

    return `dash://auth/callback?${entries.join("&")}`;
  }, [params]);

  const redirectToLoginWithMessage = useCallback((message: string) => {
    Alert.alert("Verification failed", message, [
      {
        text: "Back to Login",
        onPress: () => {
          router.replace("/login");
        },
      },
    ]);
  }, []);

  const handleVerification = useCallback(async (rawUrl: string | null | undefined) => {
    if (startedRef.current) {
      return;
    }

    startedRef.current = true;

    try {
      if (!rawUrl) {
        throw new Error("Invalid verification link. Please request a new verification email.");
      }

      const parsed = parseDeepLink(rawUrl);

      if (parsed.error) {
        throw new Error(parsed.error.message);
      }

      if (!parsed.tokens) {
        throw new Error("Invalid verification link.");
      }

      await completeSessionFromTokens(parsed.tokens);

      if (!mountedRef.current) {
        return;
      }

      router.replace("/tabs/home");
    } catch (error) {
      if (!mountedRef.current) {
        return;
      }

      const message = error instanceof Error ? error.message : "Verification failed.";
      redirectToLoginWithMessage(mapFriendlyError(message));
    } finally {
      if (mountedRef.current) {
        setProcessing(false);
      }
    }
  }, [completeSessionFromTokens, redirectToLoginWithMessage]);

  useEffect(() => {
    mountedRef.current = true;

    const run = async () => {
      const initialUrl = urlFromSubscription ?? (await Linking.getInitialURL()) ?? fallbackUrlFromParams;
      await handleVerification(initialUrl);
    };

    void run();

    return () => {
      mountedRef.current = false;
    };
  }, [fallbackUrlFromParams, handleVerification, urlFromSubscription]);

  return (
    <View style={styles.container}>
      {processing ? (
        <>
          <ActivityIndicator size="large" color="#208AEF" />
          <Text style={styles.text}>Completing verification...</Text>
        </>
      ) : (
        <Text style={styles.text}>Redirecting...</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    paddingHorizontal: 24,
  },
  text: {
    color: "#fff",
    fontSize: 16,
    textAlign: "center",
  },
});
