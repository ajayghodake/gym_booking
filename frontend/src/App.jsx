import { useEffect, useState } from "react";
import { getSlots, bookSlot, cancelSlot } from "./api";
import "./App.css";

function App() {
  const [slots, setSlots] = useState([]);

  const fetchSlots = async () => {
    try {
      const res = await getSlots();
      setSlots(res.data);
    } catch (err) {
      console.error("Error fetching slots:", err);
    }
  };

  useEffect(() => {
    fetchSlots();
  }, []);

  const handleBook = async (id) => {
    try {
      const res = await bookSlot(id);
      alert(res.data.message);
      fetchSlots();
    } catch (err) {
      console.error(err);
    }
  };

  const handleCancel = async (id) => {
    try {
      const res = await cancelSlot(id);
      alert(res.data.message);
      fetchSlots();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container">
      <h1>Gym Slot Booking</h1>

      {slots.map((slot) => (
        <div key={slot.id} className="slot-card">
          <h3>{slot.time}</h3>
          <p>Booked: {slot.booked_count} / 10</p>

          <button onClick={() => handleBook(slot.id)}>Book</button>
          <button onClick={() => handleCancel(slot.id)}>Cancel</button>
        </div>
      ))}
    </div>
  );
}

export default App;