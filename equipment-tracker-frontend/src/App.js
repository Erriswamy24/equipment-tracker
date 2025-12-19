import { useEffect, useState } from "react";
import EquipmentList from "./Components/EquipmentList";
import EquipmentForm from "./Components/EquipmentForm";
import {
  getEquipment,
  addEquipment,
  updateEquipment,
  deleteEquipment,
} from "./Services/Api";
import "./App.css";

function App() {
  const [equipment, setEquipment] = useState([]);
  const [selected, setSelected] = useState(null);

  // Load equipment data
  const loadData = async () => {
    const res = await getEquipment();
    setEquipment(res.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  // Add or update equipment
  const handleSubmit = async (data) => {
    if (selected) {
      await updateEquipment(selected.id, data);
      setSelected(null);
    } else {
      await addEquipment(data);
    }
    loadData();
  };

  // Delete equipment
  const handleDelete = async (id) => {
    await deleteEquipment(id);
    loadData();
  };

  return (
    <div className="page-wrapper">
      <div className="app-container">
        <h2>Equipment Tracker</h2>

        <EquipmentForm
          onSubmit={handleSubmit}
          selected={selected}
        />

        <EquipmentList
          equipment={equipment}
          onDelete={handleDelete}
          onEdit={setSelected}
        />
      </div>
    </div>
  );
}

export default App;
