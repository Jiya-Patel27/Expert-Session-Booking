import { useEffect } from "react";
import { connectSocket } from "../services/socket";

export function useRealtimeSlots(expertId, onRefresh) {
  useEffect(() => {
    if (!expertId || typeof onRefresh !== "function") {
      return undefined;
    }

    let pollingId = null;
    const socket = connectSocket();

    const triggerRefresh = (payload = {}) => {
      if (!payload.expertId || payload.expertId === expertId) {
        onRefresh();
      }
    };

    const enablePollingFallback = () => {
      if (!pollingId) {
        pollingId = setInterval(onRefresh, 15000);
      }
    };

    socket.on("connect_error", enablePollingFallback);
    socket.on("slotBooked", triggerRefresh);
    socket.on("slotsUpdated", triggerRefresh);
    socket.emit("joinExpertRoom", { expertId });

    enablePollingFallback();

    return () => {
      socket.emit("leaveExpertRoom", { expertId });
      socket.off("connect_error", enablePollingFallback);
      socket.off("slotBooked", triggerRefresh);
      socket.off("slotsUpdated", triggerRefresh);
      clearInterval(pollingId);
    };
  }, [expertId, onRefresh]);
}
