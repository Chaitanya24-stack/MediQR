import API from "./api";

export const getFoodRecommendation = async (data) => {
  const res = await API.post("/ai/food", data);
  return res.data;
};