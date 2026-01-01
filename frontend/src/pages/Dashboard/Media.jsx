import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import AdminLayout from "../../components/AdminLayout";

const Media = () => {
  const [media, setMedia] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [editing, setEditing] = useState(null);
  const [editData, setEditData] = useState({});

  const load = () => {
    const stored = JSON.parse(localStorage.getItem("media") || "[]");
    setMedia(stored);
  };

  useEffect(() => {
    load();
  }, []);

  const remove = async (id) => {
    if (!window.confirm("Delete permanently?")) return;

    const item = media.find(m => m.id === id);
    if (!item) return;

    // Delete from Cloudinary
    try {
      for (const f of item.files) {
        await axios.delete(`http://localhost:5001/api/upload/${f.public_id}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        });
      }
    } catch (error) {
      console.error('Delete from Cloudinary failed:', error);
      // Continue with local delete anyway
    }

    // Delete from localStorage
    const updated = media.filter(m => m.id !== id);
    localStorage.setItem("media", JSON.stringify(updated));
    setMedia(updated);
  };

  const enableEdit = (id) => {
    const item = media.find(m => m.id === id);
    if (item) {
      setEditing(id);
      setEditData({ ...item });
    }
  };

  const saveEdit = (id) => {
    const updated = media.map(m =>
      m.id === id ? { ...editData, locked: true } : m
    );
    localStorage.setItem("media", JSON.stringify(updated));
    setMedia(updated);
    setEditing(null);
    setEditData({});
  };

  const cancelEdit = () => {
    setEditing(null);
    setEditData({});
  };

  const getType = (category) => {
    if (category === "Featured Images") return "Images";
    if (category === "Documents") return "PDF";
    if (category === "Home Page Slider") return "Images";
    if (category === "Audio") return "Audios";
    if (category === "Video") return "Videos";
    return "Images";
  };

  const filteredMedia = media.filter((m) => {
    const url = m.link || (m.files && m.files[0] ? m.files[0].url : m.imageUrl || "");
    const matchesSearch =
      (m.title && m.title.toLowerCase().includes(search.toLowerCase())) ||
      (url && url.toLowerCase().includes(search.toLowerCase())) ||
      (m.link && m.link.toLowerCase().includes(search.toLowerCase()));

    const matchesFilter = filter === "All" || getType(m.category) === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <AdminLayout>
      <div
        style={{
          minHeight: "100vh",
          backgroundColor: "#0f3b2e",
          padding: "15px",
          color: "#fff"
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "15px"
          }}
        >
          <h3 style={{ fontSize: "34px", fontWeight: "700" }}>Media</h3>
          <Link
            to="/admin/add-media"
            style={{
              backgroundColor: "#0d6efd",
              color: "#fff",
              padding: "8px 14px",
              borderRadius: "5px",
              textDecoration: "none"
            }}
          >
            + Add Media
          </Link>
        </div>

        <input
          placeholder="Search by title or URL..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: "100%",
            height: "38px",
            marginBottom: "15px",
            padding: "0 10px",
            borderRadius: "8px"
          }}
        />

        <div style={{ marginBottom: "20px" }}>
          {["All", "Images", "Videos", "Audios", "PDF"].map((item) => (
            <label key={item} style={{ marginRight: "15px" }}>
              <input
                type="radio"
                value={item}
                checked={filter === item}
                onChange={(e) => setFilter(e.target.value)}
              />{" "}
              {item}
            </label>
          ))}
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "15px"
          }}
        >
          {filteredMedia.map((m, index) => {
            const isEditing = editing === m.id;
            const url = m.link || (m.files && m.files[0] ? m.files[0].url : m.imageUrl || "");
            const isImage = url.startsWith("data:image") || url.includes("cloudinary") && (url.includes("image") || url.match(/\.(jpg|jpeg|png|gif|webp)/i));

            return (
              <div
                key={m.id}
                style={{
                  background: "#fff",
                  color: "#000",
                  padding: "15px",
                  borderRadius: "8px",
                  position: "relative",
                  height: "180px"
                }}
              >
                {isEditing ? (
                  <div>
                    <input
                      value={editData.title || ""}
                      onChange={(e) => setEditData({ ...editData, title: e.target.value })}
                      placeholder="Title"
                      style={{ width: "100%", marginBottom: "5px" }}
                    />
                    <input
                      value={editData.description || ""}
                      onChange={(e) => setEditData({ ...editData, description: e.target.value })}
                      placeholder="Description"
                      style={{ width: "100%", marginBottom: "5px" }}
                    />
                    <input
                      value={editData.link || ""}
                      onChange={(e) => setEditData({ ...editData, link: e.target.value })}
                      placeholder="Link"
                      style={{ width: "100%", marginBottom: "5px" }}
                    />
                    <button onClick={() => saveEdit(m.id)} style={{ marginRight: "5px" }}>Save</button>
                    <button onClick={cancelEdit}>Cancel</button>
                  </div>
                ) : (
                  <>
                    <div style={{ fontWeight: "600", marginBottom: "5px" }}>
                      {index + 1}. {m.title || "Untitled"}
                    </div>

                    {isImage && (
                      <img
                        src={url}
                        alt=""
                        style={{
                          width: "100%",
                          height: "70px",
                          objectFit: "cover",
                          borderRadius: "4px"
                        }}
                      />
                    )}

                    <div
                      style={{
                        position: "absolute",
                        bottom: "10px",
                        right: "10px"
                      }}
                    >
                      <button
                        onClick={() => navigator.clipboard.writeText(url)}
                        style={{
                          border: "none",
                          background: "transparent",
                          cursor: "pointer"
                        }}
                      >
                        📄
                      </button>
                      <button
                        onClick={() => enableEdit(m.id)}
                        style={{
                          border: "none",
                          background: "transparent",
                          cursor: "pointer",
                          color: "#007bff"
                        }}
                      >
                        ✏️
                      </button>
                      <button
                        onClick={() => remove(m.id)}
                        style={{
                          border: "none",
                          background: "transparent",
                          cursor: "pointer",
                          color: "#dc3545"
                        }}
                      >
                        🗑️
                      </button>
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </AdminLayout>
  );
};

export default Media;
