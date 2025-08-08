import { HomeContextProvider } from "./home-provider";

// Exports
export * from './home-provider'

export const DashboardProviders = ({ children }: { children: React.ReactNode }) => {
  return <HomeContextProvider>{children}</HomeContextProvider>;
};