import { User } from './api.types';

export type UserProfile = User;

export interface UpdateUserData {
  name?: string;
  phoneNumber?: string;
}

export interface ChangePasswordData {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}