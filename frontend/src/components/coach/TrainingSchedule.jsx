import { useState, useEffect } from 'react';

const TrainingSchedule = ({ isStudent = false }) => {
  const [schedules, setSchedules] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("trainingSchedule");
    if (saved) {
      setSchedules(JSON.parse(saved));
    } else {
      setSchedules([{ slNo: 1, date: '', session: 'Morning', time: '' }]);
    }
  }, []);

  const addRow = () => {
    const newSlNo = schedules.length + 1;
    setSchedules([...schedules, { slNo: newSlNo, date: '', session: 'Morning', time: '' }]);
  };

  const deleteRow = (index) => {
    const newSchedules = schedules.filter((_, i) => i !== index);
    const updated = newSchedules.map((item, i) => ({ ...item, slNo: i + 1 }));
    setSchedules(updated);
  };

  const updateField = (index, field, value) => {
    const newSchedules = [...schedules];
    newSchedules[index][field] = value;
    setSchedules(newSchedules);
  };

  const saveData = () => {
    localStorage.setItem("trainingSchedule", JSON.stringify(schedules));
    alert("Training schedule saved!");
  };

  return (
    <div style={styles.page}>
      {/* Header */}
      <h1 style={styles.pageTitle}>{isStudent ? 'Student Dashboard' : 'Coach Dashboard'}</h1>

      {/* Section Title */}
      <div style={styles.sectionTitle}>Training Schedule</div>

      {/* Top Buttons */}
      {!isStudent && (
        <div style={styles.topButtons}>
          <button onClick={addRow} style={styles.addBtn}>+ Add Row</button>
          <button onClick={saveData} style={styles.saveAllBtn}>💾 Save All</button>
        </div>
      )}

      {/* Table */}
      <table style={styles.table}>
        <thead>
          <tr style={styles.headerRow}>
            <th style={{ width: "10%" }}>SL.NO</th>
            <th style={{ width: isStudent ? "30%" : "25%" }}>DATE</th>
            <th style={{ width: isStudent ? "30%" : "25%" }}>SESSION</th>
            {!isStudent && <th style={{ width: "25%" }}>TIME</th>}
            <th style={{ width: isStudent ? "30%" : "15%" }}>ACTIONS</th>
          </tr>
        </thead>

        <tbody>
          {schedules.map((schedule, index) => (
            <tr key={index} style={styles.bodyRow}>
              <td>{schedule.slNo}</td>

              <td>
                <input
                  type="date"
                  value={schedule.date}
                  onChange={(e) => !isStudent && updateField(index, 'date', e.target.value)}
                  readOnly={isStudent}
                  style={styles.input}
                />
              </td>

              <td>
                <select
                  value={schedule.session}
                  onChange={(e) => !isStudent && updateField(index, 'session', e.target.value)}
                  disabled={isStudent}
                  style={styles.select}
                >
                  <option>Morning</option>
                  <option>Evening</option>
                </select>
              </td>

              {!isStudent && (
                <td>
                  <input
                    type="text"
                    value={schedule.time}
                    onChange={(e) => updateField(index, 'time', e.target.value)}
                    style={styles.input}
                  />
                </td>
              )}

              <td>
                {!isStudent && (
                  <>
                    <button onClick={() => {}} style={styles.saveBtn}>Save</button>
                    <button onClick={() => deleteRow(index)} style={styles.deleteBtn}>Delete</button>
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

export default TrainingSchedule;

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

  input: {
    width: "95%",
    height: "36px",
    padding: "0 10px",
    fontSize: "15px",
    borderRadius: "8px",
    border: "1px solid #ccc",
  },

  select: {
    width: "95%",
    height: "36px",
    padding: "0 10px",
    fontSize: "15px",
    borderRadius: "8px",
    border: "1px solid #ccc",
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