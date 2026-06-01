import { createContext, useContext, ReactNode, useState, useEffect } from "react";
import { useQuery } from "react-query";
import * as apiClient from "../api/auth";

export type ToastMessage = {
  message: string;
  type: "SUCCESS" | "ERROR" | "INFO";
};

interface AppContextType {
  userId?: string;
  userRole?: string;
  userFirstName?: string;
  isLoggedIn: boolean;
  isLoading: boolean;
  toast: ToastMessage | null;
  showToast: (toast: ToastMessage) => void;
  dismissToast: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppContextProvider = ({ children }: { children: ReactNode }) => {
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const { data, isError, isLoading } = useQuery("validateToken", apiClient.validateToken, {
    retry: false,
    onError: () => {},
  });

  const showToast = (toastMessage: ToastMessage) => {
    setToast(toastMessage);
    setTimeout(() => setToast(null), 4000);
  };

  const dismissToast = () => setToast(null);

  return (
    <AppContext.Provider
      value={{
        userId: data?.userId,
        userRole: data?.role,
        userFirstName: data?.firstName,
        isLoggedIn: !isError && !!data,
        isLoading,
        toast,
        showToast,
        dismissToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useAppContext must be used within AppContextProvider");
  return context;
};
