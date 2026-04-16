import axios from "axios";

const API = "http://localhost:3000";

export const getSlots = () => axios.get(`${API}/slots`);
export const bookSlot = (id) => axios.post(`${API}/book`, { id });
export const cancelSlot = (id) => axios.post(`${API}/cancel`, { id });