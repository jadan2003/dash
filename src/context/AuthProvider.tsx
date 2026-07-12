import React, {
  useCallback,
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import * as SecureStore from "expo-secure-store";

import { authApiBaseUrl } from "@/lib/api";

type SignupPayload = {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  password: string;
};

type AuthSession = {
  accessToken: string;
  refreshToken: string;
  expiresAt: number;
  tokenType: string;
};

type AuthProfile = {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  avatar: string | null;
  role: string;
  emailVerifiedAt: string | null;
  lastLoginAt: string | null;
  createdAt: string;
  updatedAt: string;
};

type AuthenticatedUser = {
  id: string;
  email: string | null;
};

type LoginResponse = {
  user: {
    id: string;
    email: string | null;
  };
  profile: AuthProfile;
  tokens: AuthSession;
};

type MeResponse = {
  user: {
    id: string;
    email: string | null;
  };
  profile: AuthProfile;
};

type ApiSuccess<T> = {
  success: true;
  message: string;
  data?: T;
};

type ApiFailure = {
  success: false;
  message: string;
};

const SESSION_STORAGE_KEY = "dash.auth.session";
const USER_STORAGE_KEY = "dash.auth.user";

function getErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }

  return "Something went wrong. Please try again.";
}

async function request<T>(
  path: string,
  init: RequestInit,
): Promise<T | undefined> {
  const response = await fetch(`${authApiBaseUrl}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init.headers ?? {}),
    },
  });

  const payload = (await response.json()) as
    | ApiSuccess<T>
    | ApiFailure;

  if (!response.ok || !payload.success) {
    throw new Error(payload.message || "Request failed.");
  }

  return payload.data;
}


type AuthContextType = {
  session: AuthSession | null;
  user: AuthenticatedUser | null;
  profile: AuthProfile | null;
  loading: boolean;
  login: (
    identifier: string,
    password: string
  ) => Promise<void>;
  signup: (
    payload: SignupPayload
  ) => Promise<void>;
  logout: () => Promise<void>;
  forgotPassword: (
    identifier: string
  ) => Promise<void>;
  completeSessionFromTokens: (
    session: AuthSession
  ) => Promise<void>;
  getCurrentUser: () => Promise<void>;
  restoreSession: () => Promise<void>;
};


const AuthContext =
  createContext<AuthContextType | undefined>(
    undefined
  );


export function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const isMountedRef = useRef(true);
  const restoreRunRef = useRef(0);

  const [session, setSession] =
    useState<AuthSession | null>(null);

  const [user, setUser] =
    useState<AuthenticatedUser | null>(null);

  const [profile, setProfile] =
    useState<AuthProfile | null>(null);

  const [loading, setLoading] =
    useState(true);

  const canUpdateState = useCallback((runId?: number) => {
    if (!isMountedRef.current) {
      return false;
    }

    if (typeof runId === "number") {
      return runId === restoreRunRef.current;
    }

    return true;
  }, []);

  const persistSession = useCallback(async (
    authSession: AuthSession,
    authenticatedUser: AuthenticatedUser,
    authProfile: AuthProfile,
  ) => {
    await Promise.all([
      SecureStore.setItemAsync(
        SESSION_STORAGE_KEY,
        JSON.stringify(authSession),
      ),
      SecureStore.setItemAsync(
        USER_STORAGE_KEY,
        JSON.stringify({
          user: authenticatedUser,
          profile: authProfile,
        }),
      ),
    ]);

    if (!canUpdateState()) {
      return;
    }

    setSession(authSession);
    setUser(authenticatedUser);
    setProfile(authProfile);
  }, [canUpdateState]);

  const clearSession = useCallback(async () => {
    await Promise.all([
      SecureStore.deleteItemAsync(
        SESSION_STORAGE_KEY,
      ),
      SecureStore.deleteItemAsync(
        USER_STORAGE_KEY,
      ),
    ]);

    if (!canUpdateState()) {
      return;
    }

    setSession(null);
    setUser(null);
    setProfile(null);
  }, [canUpdateState]);

  const restorePersistedSession = useCallback(async () => {
    const runId = ++restoreRunRef.current;

    try {
      const storedSessionRaw =
        await SecureStore.getItemAsync(
          SESSION_STORAGE_KEY,
        );

      const storedUserRaw =
        await SecureStore.getItemAsync(
          USER_STORAGE_KEY,
        );

      if (
        !storedSessionRaw ||
        !storedUserRaw
      ) {
        if (canUpdateState(runId)) {
          setLoading(false);
        }
        return;
      }

      const parsedSession =
        JSON.parse(storedSessionRaw) as AuthSession;

      const parsedUser =
        JSON.parse(storedUserRaw) as {
          user: AuthenticatedUser;
          profile: AuthProfile;
        };

      if (!canUpdateState(runId)) {
        return;
      }

      setSession(parsedSession);
      setUser(parsedUser.user);
      setProfile(parsedUser.profile);

      await request<MeResponse>(
        "/me",
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${parsedSession.accessToken}`,
          },
        },
      );
    } catch {
      await clearSession();
    } finally {
      if (canUpdateState(runId)) {
        setLoading(false);
      }
    }
  }, [canUpdateState, clearSession]);

  useEffect(() => {
    const restoreTimer = setTimeout(() => {
      void restorePersistedSession();
    }, 0);

    return () => {
      clearTimeout(restoreTimer);
      isMountedRef.current = false;
      restoreRunRef.current += 1;
    };
  }, [restorePersistedSession]);




  const value = useMemo(
    () => ({


      session,
      user,
      profile,

      loading,

      async login(
        identifier: string,
        password: string,
      ) {
        const data =
          await request<LoginResponse>(
            "/login",
            {
              method: "POST",
              body: JSON.stringify({
                identifier: identifier.trim(),
                password,
              }),
            },
          );

        if (!data) {
          throw new Error(
            "Invalid login response.",
          );
        }

        await persistSession(
          data.tokens,
          data.user,
          data.profile,
        );
      },

      async signup(
        payload: SignupPayload,
      ) {
        await request<void>(
          "/signup",
          {
            method: "POST",
            body: JSON.stringify({
              firstName:
                payload.firstName.trim(),
              lastName:
                payload.lastName.trim(),
              phone:
                payload.phone.trim(),
              email:
                payload.email.trim(),
              password:
                payload.password,
            }),
          },
        );
      },

      async logout() {
        try {
          if (session?.accessToken) {
            await request<{
              message: string;
            }>(
              "/logout",
              {
                method: "POST",
                headers: {
                  Authorization: `Bearer ${session.accessToken}`,
                },
              },
            );
          }
        } finally {
          await clearSession();
        }
      },

      async forgotPassword(
        identifier: string,
      ) {
        await request<void>(
          "/password-reset",
          {
            method: "POST",
            body: JSON.stringify({
              identifier:
                identifier.trim(),
            }),
          },
        );
      },

      async completeSessionFromTokens(
        authSession: AuthSession,
      ) {
        const data =
          await request<MeResponse>(
            "/me",
            {
              method: "GET",
              headers: {
                Authorization: `Bearer ${authSession.accessToken}`,
              },
            },
          );

        if (!data) {
          throw new Error(
            "Unable to restore verified session.",
          );
        }

        await persistSession(
          authSession,
          data.user,
          data.profile,
        );
      },

      async getCurrentUser() {
        if (!session?.accessToken) {
          throw new Error(
            "No active session found.",
          );
        }

        const data =
          await request<MeResponse>(
            "/me",
            {
              method: "GET",
              headers: {
                Authorization: `Bearer ${session.accessToken}`,
              },
            },
          );

        if (!data) {
          throw new Error(
            "Unable to fetch current user.",
          );
        }

        setUser(data.user);
        setProfile(data.profile);
      },

      async restoreSession() {
        try {
          if (canUpdateState()) {
            setLoading(true);
          }
          await restorePersistedSession();
        } catch (error) {
          throw new Error(
            getErrorMessage(error),
          );
        }
      },


    }),

    [
      session,
      user,
      profile,
      loading,
      canUpdateState,
      clearSession,
      persistSession,
      restorePersistedSession,
    ]

  );



  return (

    <AuthContext.Provider
      value={value}
    >

      {children}

    </AuthContext.Provider>

  );

}




export function useAuth() {

  const context =
    useContext(AuthContext);


  if (!context) {

    throw new Error(
      "useAuth must be used inside AuthProvider"
    );

  }


  return context;

}