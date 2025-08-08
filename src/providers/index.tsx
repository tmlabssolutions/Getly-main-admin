"use client";
import { MantineProvider } from "@mantine/core";
import { AuthContextProvider } from "./auth-context";
import { theme } from "./theme";
import { ToastContainer } from "react-toastify";
import { ModalsProvider } from "@mantine/modals";
import { SessionProvider } from "next-auth/react";
import { Notifications } from '@mantine/notifications';
import '@mantine/notifications/styles.css';


export const AppProviders = ({ children, session }: { children: React.ReactNode, session:any }) => {
  return (
    <SessionProvider session={session}>
      <MantineProvider theme={theme} withGlobalClasses withCssVariables>
        <ModalsProvider>
          <ToastContainer />
          <Notifications />
          <AuthContextProvider>{children}</AuthContextProvider>
        </ModalsProvider>
      </MantineProvider>
    </SessionProvider>
  );
};
