import React from "react";

const ClubList = ({ clubs, onChange }) => {
  if (!clubs || clubs.length === 0) {
    return <p>No clubs found. Start by creating the first club!</p>;
  }

  return (
    <table>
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
        {clubs.map((club) => (
          <tr key={club.id}>
            <td>{club.id}</td>
            <td>{club.clubName}</td>
            <td>{club.category}</td>
            <td>{club.presidentEmail}</td>
            <td>{club.memberCount}</td>
            <td>{club.establishedDate}</td>
            <td>{club.status}</td>
            <td>
              <button>Edit</button>
              <button>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ClubList;
