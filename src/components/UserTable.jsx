import React from "react";

function UsersTable({ users }) {
  return (
    <table border="1" style={{ margin: "auto", width: "80%" }}>
      
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Email</th>
          <th>City</th>
          <th>Phone</th>
        </tr>
      </thead>

      <tbody>
        {users.map(user => (
          <tr key={user.id}>
            <td>{user.id}</td>
            <td>{user.name}</td>
            <td>{user.email}</td>
            <td>{user.address.city}</td>
            <td>{user.phone}</td>
          </tr>
        ))}
      </tbody>

    </table>
  );
}

export default UsersTable;