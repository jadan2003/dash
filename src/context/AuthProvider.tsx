import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import { Session } from "@supabase/supabase-js";
import { supabase } from "../lib/supabase";


type PendingSignup = {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
};


type AuthContextType = {
  session: Session | null;
  loading: boolean;

  pendingSignup: PendingSignup | null;

  checkUserExists: (
    phone: string
  ) => Promise<boolean>;

  sendOtp: (
    phone: string,
    signupData?: PendingSignup
  ) => Promise<void>;

  verifyOtp: (
    phone: string,
    token: string
  ) => Promise<{
    isNewUser: boolean;
  }>;

  completeProfile: (
    firstName: string,
    lastName: string,
    phone: string,
    email: string
  ) => Promise<void>;

  signOut: () => Promise<void>;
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

  const [session, setSession] =
    useState<Session | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [pendingSignup, setPendingSignup] =
    useState<PendingSignup | null>(null);



  useEffect(() => {

    let mounted = true;


    supabase.auth
      .getSession()
      .then(({ data: { session } }) => {

        if (mounted) {

          setSession(session);

          setLoading(false);

        }

      });


    const {
      data: { subscription },
    } =
      supabase.auth.onAuthStateChange(
        (_event, session) => {

          setSession(session);

          setLoading(false);

        }
      );


    return () => {

      mounted = false;

      subscription.unsubscribe();

    };


  }, []);




  const formatPhone = (
    phone: string
  ) => {

    let cleaned =
      phone.replace(/\s+/g, "");


    if (cleaned.startsWith("0")) {

      cleaned =
        "+254" +
        cleaned.substring(1);

    }


    if (
      cleaned.startsWith("254") &&
      !cleaned.startsWith("+")
    ) {

      cleaned =
        "+" + cleaned;

    }


    return cleaned;

  };




  const value = useMemo(
    () => ({


      session,

      loading,

      pendingSignup,



      async checkUserExists(
        phone: string
      ) {

        const formattedPhone =
          formatPhone(phone);


        const {
          data,
          error,
        } =
          await supabase
            .from("profiles")
            .select("id")
            .eq(
              "phone",
              formattedPhone
            )
            .maybeSingle();


        if (error) {

          throw error;

        }


        return !!data;

      },



      async sendOtp(
        phone: string,
        signupData?: PendingSignup
      ) {

        const formattedPhone =
          formatPhone(phone);



        if (signupData) {

          setPendingSignup({

            ...signupData,

            phone: formattedPhone,

          });

        }



        const {
          error,
        } =
          await supabase.auth
            .signInWithOtp({

              phone: formattedPhone,

            });



        if (error) {

          throw error;

        }

      },



      async verifyOtp(
        phone: string,
        token: string
      ) {

        const formattedPhone =
          formatPhone(phone);



        const {
          data,
          error,
        } =
          await supabase.auth
            .verifyOtp({

              phone: formattedPhone,

              token,

              type: "sms",

            });



        if (error) {

          throw error;

        }



        if (!data.user) {

          throw new Error(
            "Unable to verify user."
          );

        }



        const {
          data: profile,
          error: profileError,
        } =
          await supabase
            .from("profiles")
            .select("id")
            .eq(
              "id",
              data.user.id
            )
            .maybeSingle();



        if (profileError) {

          throw profileError;

        }



        return {

          isNewUser: !profile,

        };


      },



      async completeProfile(
        firstName: string,
        lastName: string,
        phone: string,
        email: string
      ) {


        const {
          data: {
            user,
          },
        } =
          await supabase.auth
            .getUser();



        if (!user) {

          throw new Error(
            "No authenticated user found."
          );

        }



        const formattedPhone =
          formatPhone(phone);



        const {
          data: existingProfile,
        } =
          await supabase
            .from("profiles")
            .select("id")
            .eq(
              "id",
              user.id
            )
            .maybeSingle();



        if (existingProfile) {

          return;

        }



        const {
          error,
        } =
          await supabase
            .from("profiles")
            .insert({

              id: user.id,

              first_name:
                firstName.trim(),

              last_name:
                lastName.trim(),

              phone:
                formattedPhone,

              email:
                email.trim(),

            });



        if (error) {

          throw error;

        }



        setPendingSignup(null);

      },



      async signOut() {

        const {
          error,
        } =
          await supabase.auth
            .signOut();


        if (error) {

          throw error;

        }


        setPendingSignup(null);

      },


    }),

    [
      session,
      loading,
      pendingSignup,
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