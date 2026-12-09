
import {
  useCallback,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { Notification } from "grommet";
import {
  NotificationContext,
  type NotificationData,
} from "./notificationStore";

interface NotificationProviderProps {
  children: ReactNode;
}

export const NotificationProvider = ({
  children,
}: NotificationProviderProps) => {
  const [notification, setNotification] =
    useState<NotificationData | null>(null);

  const showNotification = useCallback(
    (value: NotificationData) => {
      setNotification(value);
    },
    []
  );

  useEffect(() => {
    if (!notification) return;

    const timeout = window.setTimeout(() => {
      setNotification(null);
    }, 4000);

    return () => window.clearTimeout(timeout);
  }, [notification]);

  const closeNotification = () => {
    setNotification(null);
  };

  return (
    <NotificationContext.Provider value={{ showNotification }}>
      {children}

      {notification && (
        <Notification
          toast={{
            position: "top",
            autoClose: false,
          }}
          title={notification.title}
          message={notification.message}
          status={notification.status}
          onClose={closeNotification}
        />
      )}
    </NotificationContext.Provider>
  );
};

