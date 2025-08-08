import { useState } from "react";
import { httpGetUser } from "../api";
import { DashbaordApiResponse } from "../types";

export function useHomeApis() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [users, setUsers] = useState<DashbaordApiResponse | null>(null);

  const getUsers = async () => {
    setLoading(true);
    try {
      const response = await httpGetUser();
      setUsers(response.data);
    } catch (error) {
        // setError(error as string);
    }finally{
        setLoading(false);
    }
  };

  return { getUsers, users, loading, error };
}