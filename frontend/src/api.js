import axios from "axios";

// const API = "http://localhost:3000";

const API = "https://gym-backend-bsv5.onrender.com";

export const getSlots = () => axios.get(`${API}/slots`);
export const bookSlot = (id) => axios.post(`${API}/book`, { id });
export const cancelSlot = (id) => axios.post(`${API}/cancel`, { id });

