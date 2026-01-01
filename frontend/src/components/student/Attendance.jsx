import { useState, useEffect } from 'react';

const Attendance = () => {
  const [rows, setRows] = useState([
    { slNo: 1, playerName: '', morning: 'Present', evening: 'Present' }
  ]);
  const [playerNames, setPlayerNames] = useState([]);

  useEffect(() => {
    const savedPlayers = localStorage.getItem("playersData");
    if (savedPlayers) {
      const playersData = JSON.parse(savedPlayers);
      const names = [];
      playersData.forEach(yearData => {
        yearData.players.forEach(player => {
          if (player.name && !names.includes(player.name)) {
            names.push(player.name);
          }
        });
      });
      setPlayerNames(names);
    }
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem("attendanceData");
    if (saved) {
      setRows(JSON.parse(saved));
    } else {
      setRows([{ slNo: 1, playerName: '', morning: 'Present', evening: 'Present' }]);
    }
  }, []);

  return (
    <div style={styles.page}>

      {/* Section Title */}
      <div style={styles.sectionTitle}>Attendance</div>

      {/* Table */}
      <table style={styles.table}>
        <thead>
          <tr style={styles.headerRow}>
            <th style={{ width: "10%" }}>SL.NO</th>
            <th style={{ width: "30%" }}>PLAYER NAME</th>
            <th style={{ width: "30%" }}>MORNING</th>
            <th style={{ width: "30%" }}>EVENING</th>
          </tr>
        </thead>

        <tbody>
          {rows.map((row, index) => (
            <tr key={index} style={styles.bodyRow}>
              <td>{row.slNo}</td>

              <td>
                <select
                  value={row.playerName}
                  disabled
                  style={styles.select}
                >
                  <option value="">Select Player</option>
                  {playerNames.map(name => (
                    <option key={name} value={name}>{name}</option>
                  ))}
                </select>
              </td>

              <td>
                <select
                  value={row.morning}
                  disabled
                  style={styles.select}
                >
                  <option>Present</option>
                  <option>Absent</option>
                  <option>Late</option>
                  <option>Excused</option>
                </select>
              </td>

              <td>
                <select
                  value={row.evening}
                  disabled
                  style={styles.select}
                >
                  <option>Present</option>
                  <option>Absent</option>
                  <option>Late</option>
                  <option>Excused</option>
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

export default Attendance;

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
    width: "100%",
    backgroundColor: "#fff",
    color: "#000",
    borderCollapse: "collapse",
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

  select: {
    width: "95%",
    height: "36px",
    padding: "0 10px",
    fontSize: "15px",
    borderRadius: "8px",
    border: "1px solid #ccc",
  },

  footer: {
    marginTop: "40px",
    textAlign: "center",
    fontSize: "14px",
    color: "#fff",
  },
};