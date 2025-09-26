import React, { useEffect, useState } from "react";
import * as api from "../services/api";

const ClubForm = ({ onAdd, setError, editId }) => {
  const [form, setForm] = useState({
    clubName: "",
    category: "Academic",
    description: "",
    presidentEmail: "",
    memberCount: "",
    establishedDate: "",
    status: "Active",
  });
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (editId) {
      api.getClubById(editId).then((data) => {
        if (data) setForm(data);
      });
    }
  }, [editId]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editId) {
        await api.updateClub(editId, { ...form, memberCount: parseInt(form.memberCount) });
        setMessage("Club updated successfully");
      } else {
        await api.addClub({ ...form, memberCount: parseInt(form.memberCount) });
        setMessage("Club added successfully");
      }
      onAdd();
    } catch (err) {
      setError("Failed to submit form");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Club name"
        name="clubName"
        value={form.clubName}
        onChange={handleChange}
      />
      <input
        placeholder="President email"
        name="presidentEmail"
        value={form.presidentEmail}
        onChange={handleChange}
      />
      <select name="category" value={form.category} onChange={handleChange}>
        <option value="Academic">Academic</option>
        <option value="Technical">Technical</option>
        <option value="Sports">Sports</option>
        <option value="Cultural">Cultural</option>
      </select>
      <input
        placeholder="Member count"
        name="memberCount"
        type="number"
        value={form.memberCount}
        onChange={handleChange}
      />
      <input
        placeholder="Established date"
        name="establishedDate"
        type="date"
        value={form.establishedDate}
        onChange={handleChange}
      />
      <textarea
        placeholder="Club description and activities..."
        name="description"
        value={form.description}
        onChange={handleChange}
      />
      <select name="status" value={form.status} onChange={handleChange}>
        <option value="Active">Active</option>
        <option value="Inactive">Inactive</option>
        <option value="Under Review">Under Review</option>
      </select>
      <button type="submit">{editId ? "Update Club" : "Add Club"}</button>
      {message && <p>{message}</p>}
    </form>
  );
};

export default ClubForm;
