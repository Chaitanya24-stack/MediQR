import API from "./api";

export const getMyProfile = async () => {
  const res = await API.get("/patient/me");
  return res.data;
};


export const updateProfile = async (data) => {

  console.log("UPDATE DATA:", JSON.stringify(data,null,2));

  const res = await API.put(
    "/patient/update",
    data
  );

  return res.data;
};