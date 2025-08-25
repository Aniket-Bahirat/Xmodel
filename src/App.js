import React, { useState } from "react";
import "./App.css";

function App() {
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    dob: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    if (!form.name || !form.email || !form.phone || !form.dob) {
      alert("All fields are required");
      return false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      alert("Invalid email");
      return false;
    }

    if (!/^[0-9]{10}$/.test(form.phone)) {
      alert("Phone must be 10 digits");
      return false;
    }

    const today = new Date().toISOString().split("T")[0];
    if (form.dob > today) {
      alert("DOB cannot be in future");
      return false;
    }

    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      alert("Form submitted successfully!");
      setShowModal(false);
      setForm({ name: "", email: "", phone: "", dob: "" });
    }
  };

  return (
    <div className="App">
      <h1>XModal</h1>
      {!showModal && (
        <button onClick={() => setShowModal(true)}>Open Form</button>
      )}

      {showModal && (
        <div className="modal">
          <div className="modal-box">
            <h2>Enter Details</h2>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Name"
                value={form.name}
                onChange={handleChange}
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
              />
              <input
                type="text"
                name="phone"
                placeholder="Phone"
                value={form.phone}
                onChange={handleChange}
              />
              <input
                type="date"
                name="dob"
                value={form.dob}
                onChange={handleChange}
              />
              <button type="submit">Submit</button>
              <button type="button" onClick={() => setShowModal(false)}>
                Cancel
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
