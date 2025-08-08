import { notifications } from "@mantine/notifications";

export const notify = (
  message: string,
  type: "success" | "error" | "warning" | "info" = "info"
) => {
  notifications.show({
    title: type === "success" ? "Success" : type === "error" ? "Error" : type === "warning" ? "Warning" : "Info",
    message,
    color:
      type === "success"
        ? "green"
        : type === "error"
        ? "red"
        : type === "warning"
        ? "yellow"
        : "blue",
  });
};
