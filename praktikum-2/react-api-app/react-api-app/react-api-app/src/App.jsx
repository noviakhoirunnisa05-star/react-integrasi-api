// src/App.jsx

import { useState } from 'react';
import AddUserForm from './components/AddUserForm';
import UserList from './components/UserList';

export default function App() {
  const [newUsers, setNewUsers] = useState([]);

  const handleAddUser = (user) => {
    setNewUsers([user, ...newUsers]);
  };

  return (
    <div style={styles.container}>
      <h1>Praktikum 2: Mengirim Data ke Backend</h1>

      <AddUserForm onSuccess={handleAddUser} />

      <h2>Data yang Baru Dikirim</h2>

      {newUsers.length === 0 ? (
        <p>Belum ada data baru yang dikirim.</p>
      ) : (
        <table style={styles.table}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nama</th>
              <th>Email</th>
              <th>Telepon</th>
            </tr>
          </thead>

          <tbody>
            {newUsers.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.phone}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <hr />

      <UserList />
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '1000px',
    margin: '0 auto',
    padding: '2rem',
    fontFamily: 'Arial, sans-serif',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    marginTop: '1rem',
    marginBottom: '2rem',
  },
};