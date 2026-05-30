import client from "./client";

export const eventsAPI = {
  list: (start, end) =>
    client.get("/events", { params: { start, end } }),
  get: (id) => client.get(`/events/${id}`),
  create: (data) => client.post("/events", data),
  update: (id, data) => client.put(`/events/${id}`, data),
  delete: (id) => client.delete(`/events/${id}`),
};
