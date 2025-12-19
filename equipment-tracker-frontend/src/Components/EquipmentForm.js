import { useState } from "react";

function EquipmentForm({ onSubmit, selected }) {
  const [form, setForm] = useState(
    selected || {
      name: "",
      type: "Machine",
      status: "Active",
      lastCleaned: "",
    }
  );

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    setForm({ name: "", type: "Machine", status: "Active", lastCleaned: "" });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
      <select name="type" value={form.type} onChange={handleChange}>
        <option>Machine</option>
        <option>Vessel</option>
        <option>Tank</option>
        <option>Mixer</option>
      </select>
      <select name="status" value={form.status} onChange={handleChange}>
        <option>Active</option>
        <option>Inactive</option>
        <option>Under Maintenance</option>
      </select>
      <input type="date" name="lastCleaned" value={form.lastCleaned} onChange={handleChange} />
      <button type="submit">Save</button>
    </form>
  );
}

export default EquipmentForm;
