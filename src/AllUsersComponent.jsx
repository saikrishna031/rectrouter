// AllUsersComponent.jsx
import React, { useState } from 'react';
import { users } from './users';
import SingleUserComponent from './SingleUserComponent';

const AllUsersComponent = () => {
  const [userList, setUserList] = useState([]);
  const [showUsers, setShowUsers] = useState(false);

  const handleAddAllUsers = () => {
    setUserList([...users]);
    setShowUsers(true);
  };

  const handleDeleteAllUsers = () => {
    setUserList([]);
    setShowUsers(false);
  };

  const handleDeleteUser = (userId) => {
    const updatedUsers = userList.filter(user => user.id !== userId);
    setUserList(updatedUsers);
    
    // If all users are deleted, hide the user list
    if (updatedUsers.length === 0) {
      setShowUsers(false);
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h2>User Management System</h2>
      
      {!showUsers ? (
        <button
          onClick={handleAddAllUsers}
          style={{
            padding: '10px 20px',
            backgroundColor: '#4CAF50',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            marginBottom: '20px'
          }}
        >
          Add All Users
        </button>
      ) : (
        <button
          onClick={handleDeleteAllUsers}
          style={{
            padding: '10px 20px',
            backgroundColor: '#ff4444',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            marginBottom: '20px'
          }}
        >
          Delete All Users
        </button>
      )}

      {showUsers && userList.length > 0 && (
        <table
          style={{
            width: '100%',
            borderCollapse: 'collapse',
            marginTop: '20px'
          }}
        >
          <thead>
            <tr style={{ backgroundColor: '#f2f2f2' }}>
              <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #ddd' }}>Name</th>
              <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #ddd' }}>Email</th>
              <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #ddd' }}>Phone</th>
              <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #ddd' }}>Address</th>
              <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #ddd' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {userList.map(user => (
              <SingleUserComponent
                key={user.id}
                user={user}
                onDelete={handleDeleteUser}
              />
            ))}
          </tbody>
        </table>
      )}

      {showUsers && userList.length === 0 && (
        <p style={{ color: '#666', fontStyle: 'italic' }}>
          No users to display. Click "Add All Users" to add users.
        </p>
      )}
    </div>
  );
};

export default AllUsersComponent;