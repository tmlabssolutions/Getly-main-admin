import { APIResponse } from "@/types";

export interface ClientProfile {
  addressId: string;
  createdAt: string;
  dob: string;
  gender: string | null;
  id: string;
  identityNumber: string | null;
  identityType: string | null;
  personaInquiryId: string;
  personaSessionToken: string | null;
  photo: string | null;
  updatedAt: string;
  userId: string;
  verificationStatus: boolean;
}

export type OnboardingStatus =
  | "not_started"
  | "otp_pending"
  | "email_verified_pending"
  | "kyc_not_verified"
  | "documents_not_uploaded"
  | "pin_pending"
  | "done";

export interface ClientOnboarding {
  totalSteps: OnboardingStatus[];
  currentStep: OnboardingStatus;
}

export interface CardOrder extends any {}
export interface Card extends any {}
export interface Transaction extends any {}

export interface Client {
  id: string;
  firstName: string;
  lastName: string;
  middleName: string | null;
  country: string;
  phone: string;
  email: string;
  avatar: string | null;
  username: string;
  userId: string;
  onboarding: ClientOnboarding;
  cardOrders: CardOrder[];
  cards: Card[];
  transactions: Transaction[];
  verified: boolean;
}

interface Summary {
  activated: number;
  unactivated: number;
  percentage: number;
}
export interface Summaries {
  users: Summary;
  cards: Summary;
}

export interface DashbaordApiResponse extends APIResponse<Client[]> {
  status?: string;
  summary: Summaries;
}
