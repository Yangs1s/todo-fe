import api from "./api";

export const getTasks = async () => {
  const response = await api.get("/tasks");
  return response;
};

export const addTask = async (task) => {
  const response = await api.post("/tasks", { task });
  return response;
};

export const updateTask = async (taskId, isCompleted) => {
  const response = await api.put(`/tasks/${taskId}`, { isCompleted });
  return response;
};

export const deleteTask = async (taskId) => {
  const response = await api.delete(`/tasks/${taskId}`);
  return response;
};
