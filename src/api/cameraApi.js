import axios from "axios";

export const api = axios.create({
    baseURL: "https://api-app-staging.wobot.ai/app/v1",
    headers: {
        Authorization: "Bearer 4ApVMIn5sTxeW7GQ5VWeWiy",
    },
});

export const getCameras = () => api.get("/fetch/cameras");
export const updateStatus = (id, status) =>
    api.post("/update/camera/status", { id, status });
