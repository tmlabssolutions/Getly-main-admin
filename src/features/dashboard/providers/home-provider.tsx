import { createContext, use, useEffect, useState } from "react";
import { useHomeApis } from "../home/hooks/useHomeApis";
import { Box, LoadingOverlay } from "@mantine/core";
import { UiLoader } from "@/shared/ui/loader";
import { loadEnvFile } from "process";
import { DashbaordApiResponse } from "../home/types";

interface HomeContextType {
  users: DashbaordApiResponse | null;
  loading: boolean;
  error: string | null;
  toggleRetrieveUsers: () => void;
}
const HomeContext = createContext<HomeContextType>({
  users: null,
  loading: false,
  error: null,
  toggleRetrieveUsers: () => {},
});

export const HomeContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const { users, loading, error, getUsers } = useHomeApis();

  //   Retrieve users
  const [retrieveUsers, setRetrieveUsers] = useState(true);
  const toggleRetrieveUsers = () => setRetrieveUsers(!retrieveUsers);
  //   Get users
  useEffect(() => {
    if (retrieveUsers) {
      getUsers().finally(() => toggleRetrieveUsers());
    }
  }, [retrieveUsers]);

  return (
    <HomeContext.Provider
      value={{ users, loading, error, toggleRetrieveUsers }}
    >
      {loading ? <UiLoader /> : children}
    </HomeContext.Provider>
  );
};

export const useHomeContext = () => {
  const context = use(HomeContext);
  if (!context) {
    throw new Error("useHomeContext must be used within a HomeContextProvider");
  }
  return context;
};
