import { APIResponse } from "@/types";
import { SignInResponse } from "../types";
import axiosClient from "@/lib/axios-client";
import { AxiosResponse } from "axios";

export async function httpSignIn(
  email: string,
  password: string
): Promise<AxiosResponse<APIResponse<SignInResponse>>> {
  const res = await axiosClient.post<
    any,
    AxiosResponse<APIResponse<SignInResponse>>,
    any
  >("/v1/admin/sign-in", { email, password });

  return res;
}
