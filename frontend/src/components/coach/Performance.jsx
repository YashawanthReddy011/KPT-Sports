import React, { useState, useEffect } from 'react';
import axios from 'axios';

/* ================= STYLES ================= */

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#0f3b2e",
    padding: "15px",
    boxSizing: "border-box",
    color: "#fff",
  },

  pageTitle: {
    fontSize: "34px",
    fontWeight: "700",
    marginBottom: "10px",
  },

  sectionTitle: {
    textAlign: "center",
    fontSize: "18px",
    fontWeight: "600",
    marginBottom: "15px",
  },

  topButtons: {
    marginBottom: "10px",
  },

  addBtn: {
    backgroundColor: "#28a745",
    color: "#fff",
    border: "none",
    padding: "8px 14px",
    fontSize: "15px",
    borderRadius: "5px",
    marginRight: "10px",
    cursor: "pointer",
  },

  saveAllBtn: {
    backgroundColor: "#0d6efd",
    color: "#fff",
    border: "none",
    padding: "8px 14px",
    fontSize: "15px",
    borderRadius: "5px",
    cursor: "pointer",
  },

  table: {
    width: "90%",
    maxWidth: "1200px",
    margin: "0 auto",
    borderCollapse: "collapse",
    background: "#fff",
  },

  headerRow: {
    backgroundColor: "#007bff",
    color: "#fff",
    height: "48px",
    fontSize: "15px",
  },

  bodyRow: {
    height: "52px",
    fontSize: "15px",
    borderBottom: "1px solid #ddd",
  },

  input: {
    width: "95%",
    height: "36px",
    padding: "0 10px",
    fontSize: "15px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    color: "#000",
  },

  select: {
    width: "95%",
    height: "36px",
    padding: "0 10px",
    fontSize: "15px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    color: "#000",
  },

  saveBtn: {
    backgroundColor: "#0d6efd",
    color: "#fff",
    border: "none",
    padding: "6px 12px",
    fontSize: "14px",
    borderRadius: "5px",
    marginRight: "8px",
    cursor: "pointer",
  },

  deleteBtn: {
    backgroundColor: "#dc3545",
    color: "#fff",
    border: "none",
    padding: "6px 12px",
    fontSize: "14px",
    borderRadius: "5px",
    cursor: "pointer",
  },

  footer: {
    marginTop: "40px",
    textAlign: "center",
    fontSize: "14px",
    color: "#fff",
  },
};

const Performance = ({ isStudent = false }) => {
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch players from backend (mock for now)
  useEffect(() => {
    const fetchPlayers = async () => {
      setLoading(true);
      try {
        const saved = localStorage.getItem("performanceData");
        if (saved) {
          const parsed = JSON.parse(saved);
          setPlayers(parsed);
        } else {
          setPlayers([
            {
              id: 1,
              name: 'Athlete A',
              status: 'High Performance'
            },
            {
              id: 2,
              name: 'Athlete B',
              status: 'Progressing Well'
            },
            {
              id: 3,
              name: 'Athlete C',
              status: 'In Development'
            },
            {
              id: 4,
              name: 'Athlete D',
              status: 'High Performance'
            }
          ]);
        }
      } catch (err) {
        console.error('Error loading performance data:', err);
        setError('Failed to load performance data');
        setPlayers([]);
      } finally {
        setLoading(false);
      }
    };
    fetchPlayers();
  }, []);

  const handleStatusChange = (id, newStatus) => {
    setPlayers(players.map(player =>
      player.id === id ? { ...player, status: newStatus } : player
    ));
  };

  const handleNameChange = (id, newName) => {
    setPlayers(players.map(player =>
      player.id === id ? { ...player, name: newName } : player
    ));
  };

  const addRow = () => {
    const newId = Math.max(...players.map(p => p.id), 0) + 1;
    setPlayers([...players, {
      id: newId,
      name: '',
      status: 'In Development'
    }]);
  };

  const deleteRow = (id) => {
    setPlayers(players.filter(player => player.id !== id));
  };

  const saveAll = () => {
    localStorage.setItem("performanceData", JSON.stringify(players));
    alert("Performance data saved successfully!");
  };

  const savePlayer = async (player) => {
    setLoading(true);
    try {
      // Mock API call - replace with actual endpoint
      // await axios.post('/api/performance', player);
      alert(`Player ${player.name} saved successfully!`);
    } catch (err) {
      setError('Failed to save player');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div style={{ padding: "20px", textAlign: "center" }}>Loading...</div>;
  if (error) return <div style={{ padding: "20px", textAlign: "center", color: "red" }}>{error}</div>;

  return (
    <div style={styles.page}>
      {/* Header */}
      <h1 style={styles.pageTitle}>{isStudent ? 'Student Dashboard' : 'Coach Dashboard'}</h1>

      {/* Section Title */}
      <div style={styles.sectionTitle}>Performance Reports</div>

      {/* Top Buttons */}
      {!isStudent && (
        <div style={styles.topButtons}>
          <button onClick={addRow} style={styles.addBtn}>Add Row</button>
          <button onClick={saveAll} style={styles.saveAllBtn}>💾 Save All</button>
        </div>
      )}

      {/* Table */}
      <table style={styles.table}>
        <thead>
          <tr style={styles.headerRow}>
            <th style={{ width: "8%" }}>SL.NO</th>
            <th style={{ width: "45%" }}>ATHLETE NAME</th>
            <th style={{ width: "27%" }}>STATUS</th>
            <th style={{ width: "20%" }}>ACTIONS</th>
          </tr>
        </thead>

        <tbody>
          {players.map((player, index) => (
            <tr key={player.id} style={styles.bodyRow}>
              <td>{index + 1}</td>

              <td>
                <input
                  type="text"
                  value={player.name}
                  onChange={(e) => !isStudent && handleNameChange(player.id, e.target.value)}
                  readOnly={isStudent}
                  style={styles.input}
                />
              </td>

              <td>
                <select
                  value={player.status}
                  onChange={(e) => !isStudent && handleStatusChange(player.id, e.target.value)}
                  disabled={isStudent}
                  style={styles.select}
                >
                  <option>High Performance</option>
                  <option>Progressing Well</option>
                  <option>In Development</option>
                </select>
              </td>

              <td>
                {!isStudent && (
                  <>
                    <button onClick={() => savePlayer(player)} style={styles.saveBtn}>Save</button>
                    <button onClick={() => deleteRow(player.id)} style={styles.deleteBtn}>Delete</button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Footer */}
      <div style={styles.footer}>
        © 2023 KPT Sports. All rights reserved.
      </div>
    </div>
  );
};

export default Performance;
