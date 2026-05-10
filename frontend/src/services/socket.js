import { io } from "socket.io-client";
import { BASE_URL } from "./api";

let socketInstance;

export function connectSocket() {
  if (!socketInstance) {
    socketInstance = io(import.meta.env.VITE_SOCKET_URL || BASE_URL, {
      autoConnect: true,
      transports: ["websocket", "polling"]
    });
  }

  return socketInstance;
}

export function disconnectSocket() {
  if (socketInstance) {
    socketInstance.disconnect();
    socketInstance = null;
  }
}
