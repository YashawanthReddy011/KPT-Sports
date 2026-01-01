import { useState, useEffect } from 'react';

const Attendance = ({ isStudent = false }) => {
  const [date, setDate] = useState('');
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

  const addRow = () => {
    const newSlNo = rows.length + 1;
    setRows([...rows, { slNo: newSlNo, playerName: '', morning: 'Present', evening: 'Present' }]);
  };

  const deleteRow = (index) => {
    const newRows = rows.filter((_, i) => i !== index);
    const updated = newRows.map((row, i) => ({ ...row, slNo: i + 1 }));
    setRows(updated);
  };

  const updateField = (index, field, value) => {
    const newRows = [...rows];
    newRows[index][field] = value;
    setRows(newRows);
  };

  const saveAttendance = () => {
    if (!date) {
      alert("Please select a date");
      return;
    }
    localStorage.setItem("attendanceData", JSON.stringify(rows));
    alert("Attendance saved for " + date);
  };

  return (
    <div style={styles.page}>
      {/* Header */}
      <h1 style={styles.pageTitle}>{isStudent ? 'Student Dashboard' : 'Coach Dashboard'}</h1>

      {/* Section Title */}
      <div style={styles.sectionTitle}>Attendance</div>

      {/* Date Selector */}
      {!isStudent && (
        <div style={styles.dateSelector}>
          <label style={styles.dateLabel}>Select Date:</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            style={styles.dateInput}
          />
        </div>
      )}

      {/* Top Buttons */}
      {!isStudent && (
        <div style={styles.topButtons}>
          <button onClick={addRow} style={styles.addBtn}>➕ Add Player</button>
          <button onClick={saveAttendance} style={styles.saveAllBtn}>💾 Save Attendance</button>
        </div>
      )}

      {/* Table */}
      <table style={styles.table}>
        <thead>
          <tr style={styles.headerRow}>
            <th style={{ width: "8%" }}>SL.NO</th>
            <th style={{ width: "25%" }}>PLAYER NAME</th>
            <th style={{ width: "25%" }}>MORNING</th>
            <th style={{ width: "25%" }}>EVENING</th>
            <th style={{ width: "17%" }}>ACTIONS</th>
          </tr>
        </thead>

        <tbody>
          {rows.map((row, index) => (
            <tr key={index} style={styles.bodyRow}>
              <td>{row.slNo}</td>

              <td>
                <select
                  value={row.playerName}
                  onChange={(e) => !isStudent && updateField(index, 'playerName', e.target.value)}
                  disabled={isStudent}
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
                  onChange={(e) => !isStudent && updateField(index, 'morning', e.target.value)}
                  disabled={isStudent}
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
                  onChange={(e) => !isStudent && updateField(index, 'evening', e.target.value)}
                  disabled={isStudent}
                  style={styles.select}
                >
                  <option>Present</option>
                  <option>Absent</option>
                  <option>Late</option>
                  <option>Excused</option>
                </select>
              </td>

              <td>
                {!isStudent && <button onClick={() => deleteRow(index)} style={styles.deleteBtn}>🗑️ Delete</button>}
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

  dateSelector: {
    marginBottom: "10px",
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },

  dateLabel: {
    fontSize: "16px",
    fontWeight: "500",
  },

  dateInput: {
    padding: "8px 12px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "16px",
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