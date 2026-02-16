import React, { useState, useEffect } from "react";

// Custom Hook
const useSearch = (data, searchTerm) => {
  const [filteredData, setFilteredData] = useState(data);

  useEffect(() => {
    const results = data.filter((user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredData(results);
  }, [searchTerm, data]);

  return filteredData;
};

// Search Component
const SearchBar = ({ searchTerm, setSearchTerm }) => {
  return (
    <input
      type="text"
      placeholder="Search users..."
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      style={{ padding: "8px", marginBottom: "10px" }}
    />
  );
};

// User List Component
const UserList = ({ users }) => {
  return (
    <div>
      <h3>Total Users: {users.length}</h3>
      <ul>
        {users.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  );
};

function App() {
  const users = [
    { id: 1, name: "Alice Johnson" },
    { id: 2, name: "Bob Smith" },
    { id: 3, name: "Charlie Brown" },
    { id: 4, name: "David Miller" },
    { id: 5, name: "Eva Green" },
  ];

  const [searchTerm, setSearchTerm] = useState("");

  const filteredUsers = useSearch(users, searchTerm);

  return (
    <div style={{ padding: "20px" }}>
      <h2>User Directory</h2>

      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <UserList users={filteredUsers} />
    </div>
  );
}

export default App;