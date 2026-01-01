import { useState, useEffect } from 'react';

const TrainingSchedule = () => {
  const [schedules, setSchedules] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("trainingSchedule");
    if (saved) {
      setSchedules(JSON.parse(saved));
    } else {
      setSchedules([{ slNo: 1, date: '', session: 'Morning', time: '' }]);
    }
  }, []);

  return (
    <div style={styles.page}>

      {/* Section Title */}
      <div style={styles.sectionTitle}>Training Schedule</div>

      {/* Table */}
      <table style={styles.table}>
        <thead>
          <tr style={styles.headerRow}>
            <th style={{ width: "10%" }}>SL.NO</th>
            <th style={{ width: "25%" }}>DATE</th>
            <th style={{ width: "25%" }}>SESSION</th>
            <th style={{ width: "40%" }}>TIME</th>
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
                  readOnly
                  style={styles.input}
                />
              </td>

              <td>
                <select
                  value={schedule.session}
                  disabled
                  style={styles.select}
                >
                  <option>Morning</option>
                  <option>Evening</option>
                </select>
              </td>

              <td>
                <input
                  type="text"
                  value={schedule.time}
                  readOnly
                  style={styles.input}
                />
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

  footer: {
    marginTop: "40px",
    textAlign: "center",
    fontSize: "14px",
    color: "#fff",
  },
};