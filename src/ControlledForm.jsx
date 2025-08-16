import { useState } from "react";

export default function ControlledForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Controlled Form Submitted:\nName: ${formData.name}\nEmail: ${formData.email}`);
  };

  return (
    <div style={{ marginBottom: "40px" }}>
      <h2>Controlled Form</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Enter name"
          value={formData.name}
          onChange={handleChange}
          style={{ marginRight: "10px", padding: "6px" }}
        />
        <input
          type="email"
          name="email"
          placeholder="Enter email"
          value={formData.email}
          onChange={handleChange}
          style={{ marginRight: "10px", padding: "6px" }}
        />
        <button type="submit" style={{ padding: "6px 12px" }}>Submit</button>
      </form>
      <p>State: {JSON.stringify(formData)}</p>
    </div>
  );
}
