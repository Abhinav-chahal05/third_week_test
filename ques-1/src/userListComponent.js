import React from "react";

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

export default UserList;