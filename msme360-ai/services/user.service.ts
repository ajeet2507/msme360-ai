// TODO: Implement user profile Firestore service
// Purpose: CRUD operations for the users/{uid} Firestore document

import type { UserProfile, BusinessProfile } from "@/types";

// TODO: import { db } from '@/lib/firebase';

/**
 * TODO: Create a new user profile document in Firestore
 * Called during first-time sign-up (onAuthStateChanged handler)
 */
export async function createUserProfile(
  _uid: string,
  _data: Omit<UserProfile, "uid" | "createdAt" | "updatedAt">
): Promise<void> {
  // TODO: Implement user profile creation
  throw new Error("createUserProfile — not yet implemented");
}

/**
 * TODO: Fetch a user profile by UID
 */
export async function getUserProfile(
  _uid: string
): Promise<UserProfile | null> {
  // TODO: Implement user profile fetch
  return null;
}

/**
 * TODO: Update user profile fields
 */
export async function updateUserProfile(
  _uid: string,
  _data: Partial<UserProfile>
): Promise<void> {
  // TODO: Implement user profile update
  throw new Error("updateUserProfile — not yet implemented");
}

/**
 * TODO: Update only the business profile sub-document
 */
export async function updateBusinessProfile(
  _uid: string,
  _data: BusinessProfile
): Promise<void> {
  // TODO: Implement business profile update
  throw new Error("updateBusinessProfile — not yet implemented");
}

/**
 * TODO: Delete user profile and all associated data (GDPR/data right)
 */
export async function deleteUserProfile(_uid: string): Promise<void> {
  // TODO: Implement user deletion (cascade-delete reports, documents, conversations)
  throw new Error("deleteUserProfile — not yet implemented");
}
