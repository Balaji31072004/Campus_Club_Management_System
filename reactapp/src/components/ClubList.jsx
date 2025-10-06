import React from "react";
import * as api from "../services/api";
import "../styles/ClubList.css";

export default function ClubList({ clubs, onChange }) {
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this club?")) {
      await api.deleteClub(id);
      onChange();
    }
  };

  const safeClubs = Array.isArray(clubs) ? clubs : [];

  return (
    <div className="club-list-container">
      {safeClubs.length === 0 ? (
        <div className="empty-state">
          <h3>No clubs found. Start by creating the first club!</h3>
        </div>
      ) : (
        <table className="club-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Club Name</th>
              <th>Category</th>
              <th>President</th>
              <th>Members</th>
              <th>Established</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {safeClubs.map((club) => (
              <tr key={club.id}>
                <td>{club.id}</td>
                <td>{club.clubName}</td>
                <td>{club.category}</td>
                <td>{club.presidentEmail}</td>
                <td>{club.memberCount}</td>
                <td>{club.establishedDate}</td>
                <td>{club.status}</td>
                <td>
                  <button onClick={() => handleDelete(club.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}


