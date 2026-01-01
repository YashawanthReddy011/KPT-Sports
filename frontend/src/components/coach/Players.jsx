import { useState, useEffect } from 'react';
import api from '../../services/api';

const Players = ({ isStudent = false }) => {
  const [data, setData] = useState([]);
  const [selectedYear, setSelectedYear] = useState("all");
  const [isEditMode, setIsEditMode] = useState(false);
  const allowedYears = [2024, 2025, 2026];

  useEffect(() => {
    const fetchPlayers = async () => {
      try {
        const res = await api.get('/home/players');
        const grouped = res.data;
        const dataArray = Object.keys(grouped).map(year => ({
          year: parseInt(year),
          players: grouped[year]
        }));
        setData(dataArray);
      } catch (error) {
        console.error('Error fetching players:', error);
        // Fallback to localStorage if API fails
        const saved = localStorage.getItem("playersData");
        if (saved) {
          setData(JSON.parse(saved));
        }
      }
    };
    fetchPlayers();
  }, []);

  const addYear = () => {
    const yearInput = prompt("Enter the year to add:");
    if (!yearInput) return;

    const year = parseInt(yearInput);
    if (isNaN(year) || year < 1900 || year > 2100) {
      alert("Please enter a valid year between 1900 and 2100");
      return;
    }

    if (data.some(d => d.year === year)) {
      alert("Year already exists");
      return;
    }

    setData([...data, { year, players: [] }]);
  };

  const addOldYear = () => {
    const existingYears = data.map(d => d.year);
    let oldYear;
    if (existingYears.length === 0) {
      oldYear = 2023;
    } else {
      const minYear = Math.min(...existingYears);
      oldYear = minYear - 1;
    }
    if (data.some(d => d.year === oldYear)) {
      alert("Year already exists");
      return;
    }
    setData([{ year: oldYear, players: [] }, ...data]);
  };

  const addPlayerRow = (year) => {
    const newData = data.map(d =>
      d.year === year
        ? { ...d, players: [...d.players, { name: '', branch: '', diplomaYear: '1' }] }
        : d
    );
    setData(newData);
  };

  const updatePlayer = (year, playerIndex, field, value) => {
    const newData = data.map(d =>
      d.year === year
        ? {
            ...d,
            players: d.players.map((p, i) =>
              i === playerIndex ? { ...p, [field]: value } : p
            ),
          }
        : d
    );
    setData(newData);
  };

  const deleteRow = (year, playerIndex) => {
    const newData = data.map(d =>
      d.year === year
        ? { ...d, players: d.players.filter((_, i) => i !== playerIndex) }
        : d
    );
    setData(newData);
  };

  const deleteYear = (year) => {
    const newData = data.filter(d => d.year !== year);
    setData(newData);
  };

  const saveAll = async () => {
    try {
      await api.post('/home/players', { data });
      localStorage.setItem("playersData", JSON.stringify(data)); // backup
      alert("All data saved successfully!");
    } catch (error) {
      console.error('Error saving players:', error);
      alert("Failed to save data");
    }
  };

  return (
    <div style={styles.page}>
      {/* Header */}
      <h1 style={styles.pageTitle}>{isStudent ? '' : 'Coach Dashboard'}</h1>

      {/* Section Title */}
      <div style={styles.sectionTitle}>Players List</div>

      {/* Year Selector */}
      <div style={{ textAlign: 'center', marginBottom: '15px' }}>
        <select
          value={selectedYear}
          onChange={(e) => setSelectedYear(e.target.value)}
          style={{
            padding: '8px 14px',
            borderRadius: '6px',
            border: '1px solid #2f6f5f',
            fontSize: '14px',
            backgroundColor: '#123f33',
            color: '#ffffff',
            outline: 'none',
            cursor: 'pointer',
          }}
        >
          <option value="all" style={{ backgroundColor: '#123f33', color: '#fff' }}>
            All Years
          </option>
          {[...data]
            .map(d => d.year)
            .sort((a, b) => b - a)
            .map(year => (
              <option
                key={year}
                value={year}
                style={{ backgroundColor: '#123f33', color: '#fff' }}
              >
                {year}
              </option>
            ))}
        </select>
      </div>

      {/* Top Buttons */}
      {!isStudent && (
        <div style={styles.topButtons}>
          <button
            onClick={() => setIsEditMode(!isEditMode)}
            style={{
              ...styles.saveBtn,
              backgroundColor: isEditMode ? "#28a745" : "#ffc107",
              color: isEditMode ? "#fff" : "#000"
            }}
          >
            {isEditMode ? "✔ Done Editing" : "✏️ Edit"}
          </button>

          <button onClick={saveAll} style={styles.saveAllBtn}>💾 Save All</button>

          {isEditMode && (
            <button onClick={addYear} style={styles.addBtn}>+ Add New Year</button>
          )}
        </div>
      )}

      {/* Content */}
      {(() => {
        const displayedData =
          selectedYear === "all"
            ? [...data].sort((a, b) => b.year - a.year)
            : data.filter(d => d.year === Number(selectedYear));
        return displayedData.map((yearData, yearIndex) => (
          <div key={yearData.year}>
            <div
              style={{
                height: "4px",
                width: "100%",
                background: "linear-gradient(to right, #0d6efd, #20c997)",
                borderRadius: "10px",
                marginBottom: "12px",
              }}
            />
            <h3 style={styles.yearTitle}>Year: {yearData.year}</h3>

            {!isStudent && isEditMode && (
              <div style={{ marginBottom: '10px' }}>
                <button
                  onClick={() => deleteYear(yearData.year)}
                  style={styles.deleteBtn}
                >
                  Delete Year
                </button>
              </div>
            )}

            {!isStudent && isEditMode && (
              <div style={{ marginBottom: '10px' }}>
                <button onClick={() => addPlayerRow(yearData.year)} style={styles.addBtn}>+ Add Player</button>
              </div>
            )}

            <table style={styles.table}>
              <thead>
                <tr style={styles.headerRow}>
                  <th style={{ padding: "12px 16px", textAlign: "left" }}>SL.NO</th>
                  <th style={{ padding: "12px 16px", textAlign: "left" }}>YEAR</th>
                  <th style={{ padding: "12px 16px", textAlign: "left" }}>PLAYER NAME</th>
                  <th style={{ padding: "12px 16px", textAlign: "left" }}>BRANCH</th>
                  <th style={{ padding: "12px 16px", textAlign: "left" }}>DIPLOMA YEAR</th>
                  {!isStudent && <th style={{ padding: "12px 16px", textAlign: "left" }}>ACTIONS</th>}
                </tr>
              </thead>
              <tbody>
                {yearData.players.map((player, playerIndex) => {
                  const isEditable = !isStudent && isEditMode;
                  return (
                    <tr
                      key={playerIndex}
                      style={styles.bodyRow}
                      onMouseEnter={(e) => (e.currentTarget.style.background = "#f5faff")}
                      onMouseLeave={(e) => (e.currentTarget.style.background = "#fff")}
                    >
                      <td style={{ padding: "10px 16px" }}>{playerIndex + 1}</td>
                      <td style={{ padding: "10px 16px" }}>{yearData.year}</td>
                      <td style={{ padding: "10px 16px" }}>
                        <input
                          type="text"
                          value={player.name}
                          onChange={(e) => updatePlayer(yearData.year, playerIndex, 'name', e.target.value)}
                          readOnly={!isEditable}
                          style={{ ...styles.input, backgroundColor: !isEditable ? '#f8f9fa' : '#fff' }}
                        />
                      </td>
                      <td style={{ padding: "10px 16px" }}>
                        <input
                          type="text"
                          value={player.branch}
                          onChange={(e) => updatePlayer(yearData.year, playerIndex, 'branch', e.target.value)}
                          readOnly={!isEditable}
                          style={{ ...styles.input, backgroundColor: !isEditable ? '#f8f9fa' : '#fff' }}
                        />
                      </td>
                      <td style={{ padding: "10px 16px" }}>
                        <select
                          value={player.diplomaYear}
                          onChange={(e) => updatePlayer(yearData.year, playerIndex, 'diplomaYear', e.target.value)}
                          disabled={!isEditable}
                          style={{ ...styles.select, backgroundColor: !isEditable ? '#f8f9fa' : '#fff' }}
                        >
                          <option>1</option>
                          <option>2</option>
                          <option>3</option>
                        </select>
                      </td>
                      {!isStudent && isEditable && (
                        <td style={{ padding: "10px 16px" }}>
                          <button
                            onClick={() => deleteRow(yearData.year, playerIndex)}
                            style={styles.deleteBtn}
                          >
                            Delete
                          </button>
                        </td>
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ));
      })()}

      {/* Footer */}
      <div style={styles.footer}>
        © 2023 KPT Sports. All rights reserved.
      </div>
    </div>
  );
};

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

  yearTitle: {
    marginTop: "20px",
    fontSize: "20px",
    fontWeight: "600",
  },

  topButtons: {
    marginBottom: "10px",
  },

  addBtn: {
    backgroundColor: "#198754",
    color: "#fff",
    border: "none",
    padding: "8px 14px",
    fontSize: "15px",
    borderRadius: "6px",
    marginRight: "10px",
    cursor: "pointer",
  },

  saveAllBtn: {
    backgroundColor: "#0b5ed7",
    color: "#fff",
    border: "none",
    padding: "8px 14px",
    fontSize: "15px",
    borderRadius: "6px",
    cursor: "pointer",
  },

  table: {
    width: "100%",
    backgroundColor: "#ffffff",
    color: "#000",
    borderCollapse: "separate",
    borderSpacing: "0",
    borderRadius: "12px",
    overflow: "hidden",
    marginBottom: "30px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
  },

  headerRow: {
    background: "linear-gradient(90deg, #0d6efd, #0a58ca)",
    color: "#fff",
    height: "52px",
    fontSize: "14px",
    textTransform: "uppercase",
    letterSpacing: "0.6px",
  },

  bodyRow: {
    height: "56px",
    fontSize: "15px",
    borderBottom: "1px solid #eee",
    transition: "background-color 0.2s ease",
  },

  input: {
    width: "92%",
    height: "38px",
    padding: "0 12px",
    fontSize: "14px",
    borderRadius: "10px",
    border: "1px solid #d0d7de",
    outline: "none",
  },

  select: {
    width: "92%",
    height: "38px",
    padding: "0 12px",
    fontSize: "14px",
    borderRadius: "10px",
    border: "1px solid #d0d7de",
    outline: "none",
    cursor: "pointer",
  },

  saveBtn: {
    backgroundColor: "#495057",
    color: "#fff",
    border: "none",
    padding: "6px 12px",
    fontSize: "14px",
    borderRadius: "6px",
    marginRight: "8px",
    cursor: "pointer",
  },

  deleteBtn: {
    backgroundColor: "#b02a37",
    color: "#fff",
    border: "none",
    padding: "6px 14px",
    fontSize: "13px",
    borderRadius: "20px",
    cursor: "pointer",
  },

  footer: {
    marginTop: "40px",
    textAlign: "center",
    fontSize: "14px",
    color: "#fff",
  },
};

export default Players;
