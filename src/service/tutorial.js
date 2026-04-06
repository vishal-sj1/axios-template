import api from "../api/axios";

// get all
export const getAllTutorials = () => api.get("/tutorials");

// get by id
export const getTutorialById = (id) =>
  api.get(`/tutorials/${id}`);

// find by title
export const findByTitle = async (title) => {
  const res = await api.get("/tutorials");
  return {
    data: res.data.filter(t =>
      t.title.toLowerCase().includes(title.toLowerCase())
    )
  };
};

// insert data
export const createTutorial = (data) =>
  api.post("/tutorials", data);

// update data by id
export const updateTutorial = (id, data) =>
  api.put(`/tutorials/${id}`, data);

// delete a single entry
export const deleteTutorial = (id) =>
  api.delete(`/tutorials/${id}`);

// DELETE ALL
export const deleteAllTutorial = async () => {
  const res = await api.get("/tutorials");

  await Promise.all(
    res.data.map(item =>
      api.delete(`/tutorials/${item.id}`)
    )
  );

  return { data: "All deleted" };
};