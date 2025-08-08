
export type Role = {
  id: string;
  name: string;
};
export interface AdminUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  role: Role;
  permissions: string[];
}

export interface AuthUser {
  firstName: string;
  lastName: string;
}

export interface SignInResponse {
  user: AdminUser;
  token: string;
}