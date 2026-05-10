import { useCallback, useEffect, useMemo, useState } from "react";
import { getExpertById } from "../services/api";

function normalizeGroupedSlots(expert) {
  const rawSlots = expert?.availableSlots || expert?.slots || [];

  if (!Array.isArray(rawSlots)) {
    return [];
  }

  if (rawSlots.length && rawSlots[0]?.slots) {
    return rawSlots.map((group) => ({
      date: group.date,
      slots: (group.slots || []).map((slot) => ({
        time: slot.time || slot.label || slot.slot,
        isBooked: Boolean(slot.isBooked || slot.booked)
      }))
    }));
  }

  const groupedByDate = rawSlots.reduce((accumulator, slot) => {
    const dateKey = slot.date;
    if (!dateKey) {
      return accumulator;
    }
    if (!accumulator[dateKey]) {
      accumulator[dateKey] = [];
    }
    accumulator[dateKey].push({
      time: slot.time || slot.timeSlot || slot.label,
      isBooked: Boolean(slot.isBooked || slot.booked)
    });
    return accumulator;
  }, {});

  return Object.entries(groupedByDate).map(([date, slots]) => ({ date, slots }));
}

export function useExpertDetails(id) {
  const [expert, setExpert] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchExpert = useCallback(async () => {
    if (!id) {
      return;
    }

    try {
      setLoading(true);
      setError("");
      const response = await getExpertById(id);
      const entity = response?.expert || response?.data || response;
      setExpert(entity);
    } catch (fetchError) {
      setError(fetchError.message || "Unable to load expert details.");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchExpert();
  }, [fetchExpert]);

  const groupedSlots = useMemo(() => normalizeGroupedSlots(expert), [expert]);

  return {
    expert,
    groupedSlots,
    loading,
    error,
    refreshExpert: fetchExpert
  };
}
