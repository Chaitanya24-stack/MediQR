import API from "./api";

export const uploadReport = async (file) => {
  const formData = new FormData();

  formData.append("report", file);

  const res = await API.post("/report/upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return res.data;
};

export const getMyReports = async () => {
  const res = await API.get("/report/my");
  return res.data;
};