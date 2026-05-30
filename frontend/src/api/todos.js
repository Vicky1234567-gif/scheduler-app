import client from "./client";

export const todosAPI = {
  list: (params) => client.get("/todos", { params }),
  create: (data) => client.post("/todos", data),
  update: (id, data) => client.put(`/todos/${id}`, data),
  delete: (id) => client.delete(`/todos/${id}`),
};
