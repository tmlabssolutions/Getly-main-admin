import { AdminUser, AuthUser } from "@/features/auth/types";
import { createContext, use, useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { redirect, useRouter } from "next/navigation";
import { setAuthToken } from "@/lib/axios-client";

interface AuthContextProps {
  user: AdminUser | null;
  token: string;
}

const AuthContext = createContext<AuthContextProps>({
  user: null,
  token: "",
});

export const AuthContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const { data: session, status } = useSession();
  const [user, setUser] = useState<AdminUser | null>(null);
  const [token, setToken] = useState<string>("");
  const router = useRouter();

  useEffect(() => {
    console.log("Session Status", status);
    console.log("Session User", session?.user);
    if (status === "authenticated") {
      setUser(session.user as AdminUser);
      setToken(session.accessToken);
      setAuthToken(session.accessToken);
    } else {
      setUser(null);
      setToken("");
    }
  }, [status, session]);

  return (
    <AuthContext.Provider value={{ user, token }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthContext = () => {
  const result = use(AuthContext);
  if (!result) {
    throw new Error("Authencation Context not initialised");
  }

  return result;
};
