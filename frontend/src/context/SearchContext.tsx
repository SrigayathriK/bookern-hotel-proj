import { createContext, useContext, useState, ReactNode } from "react";

type SearchContextType = {
  destination: string;
  checkIn: Date;
  checkOut: Date;
  adultCount: number;
  childCount: number;
  hotelId: string;
  saveSearchValues: (
    destination: string,
    checkIn: Date,
    checkOut: Date,
    adultCount: number,
    childCount: number
  ) => void;
};

const SearchContext = createContext<SearchContextType | undefined>(undefined);

export const SearchContextProvider = ({ children }: { children: ReactNode }) => {
  const [destination, setDestination] = useState<string>(() => sessionStorage.getItem("destination") || "");
  const [checkIn, setCheckIn] = useState<Date>(() => {
    const saved = sessionStorage.getItem("checkIn");
    return saved ? new Date(saved) : new Date();
  });
  const [checkOut, setCheckOut] = useState<Date>(() => {
    const saved = sessionStorage.getItem("checkOut");
    return saved ? new Date(saved) : new Date(Date.now() + 86400000);
  });
  const [adultCount, setAdultCount] = useState<number>(() => parseInt(sessionStorage.getItem("adultCount") || "1"));
  const [childCount, setChildCount] = useState<number>(() => parseInt(sessionStorage.getItem("childCount") || "0"));
  const [hotelId, setHotelId] = useState<string>("");

  const saveSearchValues = (
    destination: string,
    checkIn: Date,
    checkOut: Date,
    adultCount: number,
    childCount: number
  ) => {
    setDestination(destination);
    setCheckIn(checkIn);
    setCheckOut(checkOut);
    setAdultCount(adultCount);
    setChildCount(childCount);
    sessionStorage.setItem("destination", destination);
    sessionStorage.setItem("checkIn", checkIn.toISOString());
    sessionStorage.setItem("checkOut", checkOut.toISOString());
    sessionStorage.setItem("adultCount", adultCount.toString());
    sessionStorage.setItem("childCount", childCount.toString());
  };

  return (
    <SearchContext.Provider value={{ destination, checkIn, checkOut, adultCount, childCount, hotelId, saveSearchValues }}>
      {children}
    </SearchContext.Provider>
  );
};

export const useSearchContext = () => {
  const context = useContext(SearchContext);
  if (!context) throw new Error("useSearchContext must be used within SearchContextProvider");
  return context;
};
