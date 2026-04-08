export const requestPermission = async () => {
  if ("Notification" in window) {
    const permission = await Notification.requestPermission();
    return permission === "granted";
  }
  return false;
};

export const triggerNotification = (title, body) => {
  if (Notification.permission === "granted") {
    new Notification(title, { body });
  }
};