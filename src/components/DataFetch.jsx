import React, { useState, useEffect } from "react";
import UserTable from "./UserTable";
import './DataFetch.css'

function DataFetch() {

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const fetchUsers = async () => {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );
        const data = await response.json();
        setUsers(data);

      } catch (error) {
        console.log(error);

      } finally {
        setLoading(false);
      }
    };

    fetchUsers();

  }, []);
  
  return (
    <div style={{ textAlign: "center" }}>
      <h1>User Data</h1>

      {loading ? (
        <div style={{ textAlign: "center", marginTop: "50px" }}>
        <div className="spinner"></div>
        <h2>Loading...</h2>
        </div>
      ) : (
        <UserTable users={users} />
      )}

    </div>
  );
}

export default DataFetch;