import API from "./api";

export const getNearbyBloodBanks = async (lat, lng, bloodGroup) => {
  const res = await API.get("/blood/nearby", {
    params: {
      lat,
      lng,
      bloodGroup,
    },
  });
   
  return res.data;
};