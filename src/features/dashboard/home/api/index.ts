import axiosClient from "@/lib/axios-client";
import { AxiosResponse } from "axios";
import { DashbaordApiResponse } from "../types";

export async function httpGetUser(): Promise<AxiosResponse<DashbaordApiResponse>> {
  console.log('Getting users...')
  const response = await axiosClient.get("/v1/admin/users");
  return response;
}