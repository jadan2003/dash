import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
} from "react";

export type Place = {
  name: string;
  address: string;
  latitude: number;
  longitude: number;
} | null;

type DestinationContextType = {
  destination: Place;
  setDestination: React.Dispatch<React.SetStateAction<Place>>;

  pickup: Place;
  setPickup: React.Dispatch<React.SetStateAction<Place>>;
};

const DestinationContext =
  createContext<DestinationContextType | undefined>(undefined);

export function DestinationProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [destination, setDestination] =
    useState<Place>(null);

  const [pickup, setPickup] =
    useState<Place>(null);

  return (
    <DestinationContext.Provider
      value={{
        destination,
        setDestination,
        pickup,
        setPickup,
      }}
    >
      {children}
    </DestinationContext.Provider>
  );
}

export function useDestination() {
  const context = useContext(DestinationContext);

  if (!context) {
    throw new Error(
      "useDestination must be used inside DestinationProvider"
    );
  }

  return context;
}