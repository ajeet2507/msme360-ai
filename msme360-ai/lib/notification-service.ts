import {
  addDoc,
  collection,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  Timestamp,
  updateDoc,
} from "firebase/firestore";
import { db } from "@/lib/firebase";

export type NotificationType = "info" | "success" | "warning";

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  type: NotificationType;
  read: boolean;
  link?: string;
  createdAt: Timestamp | null;
}

interface NewNotification {
  title: string;
  message: string;
  type: NotificationType;
  link?: string;
}

const notificationsCollection = (userId: string) =>
  collection(db, "users", userId, "notifications");

export async function createNotification(
  userId: string,
  notification: NewNotification,
): Promise<string> {
  const document = await addDoc(notificationsCollection(userId), {
    ...notification,
    read: false,
    createdAt: serverTimestamp(),
  });
  return document.id;
}

export function subscribeToNotifications(
  userId: string,
  onUpdate: (notifications: AppNotification[]) => void,
  onError: (error: Error) => void,
): () => void {
  const notificationsQuery = query(
    notificationsCollection(userId),
    orderBy("createdAt", "desc"),
    limit(50),
  );

  return onSnapshot(
    notificationsQuery,
    (snapshot) => {
      try {
        const notifications = snapshot.docs.map((document) => {
          const data = document.data();
          const validType =
            data.type === "info" ||
            data.type === "success" ||
            data.type === "warning";
          const validLink =
            data.link === undefined ||
            (typeof data.link === "string" &&
              data.link.startsWith("/") &&
              !data.link.startsWith("//"));

          if (
            typeof data.title !== "string" ||
            typeof data.message !== "string" ||
            !validType ||
            typeof data.read !== "boolean" ||
            !validLink
          ) {
            throw new Error(`Notification ${document.id} has an invalid format.`);
          }

          return {
            id: document.id,
            title: data.title,
            message: data.message,
            type: data.type,
            read: data.read,
            ...(typeof data.link === "string" ? { link: data.link } : {}),
            createdAt:
              data.createdAt instanceof Timestamp ? data.createdAt : null,
          };
        });

        onUpdate(notifications);
      } catch (error) {
        onError(
          error instanceof Error
            ? error
            : new Error("Could not read notification data."),
        );
      }
    },
    onError,
  );
}

export async function markNotificationRead(
  userId: string,
  notificationId: string,
): Promise<void> {
  await updateDoc(
    doc(db, "users", userId, "notifications", notificationId),
    { read: true },
  );
}
