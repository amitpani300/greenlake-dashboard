import { createContext } from "react";

export type NotificationStatus =
  | "normal"
  | "info"
  | "warning"
  | "critical";

export interface NotificationData {
  title: string;
  message: string;
  status: NotificationStatus;
}

export interface NotificationContextType {
  showNotification: (notification: NotificationData) => void;
}

export const NotificationContext =
  createContext<NotificationContextType | undefined>(undefined);
