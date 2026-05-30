import { useState, useCallback, useEffect } from "react";
import { eventsAPI } from "../api/events";

export function useEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchEvents = useCallback(async (start, end) => {
    setLoading(true);
    try {
      const { data } = await eventsAPI.list(start?.toISOString(), end?.toISOString());
      setEvents(data);
    } catch (err) {
      console.error("Failed to fetch events:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  const createEvent = useCallback(async (data) => {
    const { data: event } = await eventsAPI.create(data);
    setEvents((prev) => [...prev, event]);
    return event;
  }, []);

  const updateEvent = useCallback(async (id, data) => {
    const { data: event } = await eventsAPI.update(id, data);
    setEvents((prev) => prev.map((e) => (e.id === id ? event : e)));
    return event;
  }, []);

  const deleteEvent = useCallback(async (id) => {
    await eventsAPI.delete(id);
    setEvents((prev) => prev.filter((e) => e.id !== id));
  }, []);

  return { events, loading, fetchEvents, createEvent, updateEvent, deleteEvent };
}
