import React, { useState, useEffect } from 'react';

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

  footer: {
    marginTop: "40px",
    textAlign: "center",
    fontSize: "14px",
    color: "#fff",
  },
};

const Performance = () => {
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

  if (loading) return <div style={{ padding: "20px", textAlign: "center" }}>Loading...</div>;
  if (error) return <div style={{ padding: "20px", textAlign: "center", color: "red" }}>{error}</div>;

  return (
    <div style={styles.page}>

      {/* Section Title */}
      <div style={styles.sectionTitle}>Performance Reports</div>

      {/* Table */}
      <table style={styles.table}>
        <thead>
          <tr style={styles.headerRow}>
            <th style={{ width: "10%" }}>SL.NO</th>
            <th style={{ width: "50%" }}>ATHLETE NAME</th>
            <th style={{ width: "40%" }}>STATUS</th>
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
                  readOnly
                  style={styles.input}
                />
              </td>

              <td>
                <select
                  value={player.status}
                  disabled
                  style={styles.select}
                >
                  <option>High Performance</option>
                  <option>Progressing Well</option>
                  <option>In Development</option>
                </select>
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