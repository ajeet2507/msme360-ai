"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Bell, Check, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import {
  markNotificationRead,
  subscribeToNotifications,
  type AppNotification,
} from "@/lib/notification-service";

function formatDate(notification: AppNotification): string {
  if (!notification.createdAt) return "Just now";
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(notification.createdAt.toDate());
}

export default function NotificationsPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (!user?.uid) return;

    return subscribeToNotifications(
      user.uid,
      (items) => {
        setNotifications(items);
        setIsLoading(false);
        const queryId = new URLSearchParams(window.location.search).get("id");
        if (queryId) {
          setSelectedId((current) => current ?? queryId);
        }
      },
      (error) => {
        setErrorMessage(error.message);
        setIsLoading(false);
      },
    );
  }, [user?.uid]);

  const selectedNotification = notifications.find(
    (notification) => notification.id === selectedId,
  );
  const unreadCount = notifications.filter((notification) => !notification.read).length;

  const selectNotification = async (notification: AppNotification) => {
    setSelectedId(notification.id);
    setErrorMessage("");

    if (!user || notification.read) return;

    try {
      await markNotificationRead(user.uid, notification.id);
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Could not mark the notification as read.",
      );
    }
  };

  return (
    <div className="mx-auto w-full max-w-6xl p-4 sm:p-6 lg:p-8">
      <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="mb-2 flex items-center gap-2 text-primary">
            <Bell className="size-5" />
            <span className="text-sm font-semibold">Updates</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight">Notifications</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {unreadCount
              ? `You have ${unreadCount} unread notification${unreadCount === 1 ? "" : "s"}.`
              : "You’re up to date."}
          </p>
        </div>
        <Button variant="outline" onClick={() => router.push("/dashboard")}>
          Back to dashboard
        </Button>
      </header>

      {errorMessage && (
        <p role="alert" className="mb-4 rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive">
          Could not sync notifications with Firebase. {errorMessage}
        </p>
      )}

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(280px,0.8fr)]">
        <section
          aria-label="Notification list"
          className="overflow-hidden rounded-2xl border border-border bg-card"
        >
          {isLoading ? (
            <div className="p-8 text-center text-sm text-muted-foreground">
              Loading notifications…
            </div>
          ) : notifications.length === 0 ? (
            <div className="flex flex-col items-center p-10 text-center">
              <div className="mb-4 rounded-full bg-muted p-4">
                <Bell className="size-6 text-muted-foreground" />
              </div>
              <h2 className="font-semibold">No notifications yet</h2>
              <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                Notifications about reports and account activity will appear here.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-border">
              {notifications.map((notification) => (
                <li key={notification.id}>
                  <button
                    type="button"
                    onClick={() => void selectNotification(notification)}
                    aria-current={selectedId === notification.id ? "true" : undefined}
                    className={`w-full p-4 text-left transition-colors hover:bg-muted/60 ${
                      selectedId === notification.id ? "bg-muted/60" : ""
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={`mt-1.5 size-2 shrink-0 rounded-full ${
                          notification.read ? "bg-transparent" : "bg-primary"
                        }`}
                      />
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-medium">{notification.title}</span>
                          <span className="text-xs text-muted-foreground">
                            {formatDate(notification)}
                          </span>
                        </span>
                        <span className="mt-1 block line-clamp-2 text-sm text-muted-foreground">
                          {notification.message}
                        </span>
                      </span>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        <aside className="min-h-56 rounded-2xl border border-border bg-card p-5">
          {selectedNotification ? (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    {selectedNotification.type}
                  </span>
                  <h2 className="mt-1 text-lg font-semibold">
                    {selectedNotification.title}
                  </h2>
                </div>
                {selectedNotification.read && (
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Check className="size-4" />
                    Read
                  </span>
                )}
              </div>
              <p className="mt-4 whitespace-pre-wrap text-sm leading-6 text-muted-foreground">
                {selectedNotification.message}
              </p>
              <p className="mt-4 text-xs text-muted-foreground">
                {formatDate(selectedNotification)}
              </p>
              {selectedNotification.link && (
                <Button
                  className="mt-5"
                  onClick={() => {
                    if (selectedNotification.link) {
                      router.push(selectedNotification.link);
                    }
                  }}
                >
                  Open related page
                  <ExternalLink className="ml-2 size-4" />
                </Button>
              )}
            </>
          ) : (
            <div className="flex h-full min-h-48 flex-col items-center justify-center text-center">
              <p className="font-medium">Notification details</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Select a notification to read it.
              </p>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
