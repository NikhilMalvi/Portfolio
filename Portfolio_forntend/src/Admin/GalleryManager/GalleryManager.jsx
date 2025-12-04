import React, { useEffect, useState } from "react";
import "./GalleryManager.css";
import {
  IoAddCircleOutline,
  IoCloudUploadOutline,
  IoTrash,
  IoSaveOutline,
  IoCopy,
  IoPencil,
} from "react-icons/io5";

const GalleryManager = () => {
  const [gallery, setGallery] = useState([]);
  const [pendingItems, setPendingItems] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editTempData, setEditTempData] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem("galleryData");
    if (stored) setGallery(JSON.parse(stored));
  }, []);

  const saveToStorage = (data) => {
    localStorage.setItem("galleryData", JSON.stringify(data));
  };

  const addNewCard = () => {
    setPendingItems([
      ...pendingItems,
      {
        id: Date.now(),
        imagePreview: null,
        file: null,
        name: "",
        alt: "",
        title: "",
        tag: "",
        size: "",
        url: "",
      },
    ]);
  };

  const uploadImage = (id, file) => {
    const preview = URL.createObjectURL(file);
    const fileSize = (file.size / 1024).toFixed(1) + " KB";

    setPendingItems(
      pendingItems.map((item) =>
        item.id === id
          ? {
              ...item,
              imagePreview: preview,
              file,
              name: file.name.split(".")[0],
              size: fileSize,
              url: preview,
            }
          : item
      )
    );
  };

  const saveItem = (item) => {
    if (!item.imagePreview) return alert("Please upload an image.");
    if (!item.name.trim()) return alert("Name required.");
    if (!item.alt.trim()) return alert("ALT text required.");

    const updated = [...gallery, item];
    setGallery(updated);
    setPendingItems(pendingItems.filter((i) => i.id !== item.id));
    saveToStorage(updated);
  };

  const deleteItem = (id) => {
    if (!window.confirm("Delete this item?")) return;
    const updated = gallery.filter((i) => i.id !== id);
    setGallery(updated);
    saveToStorage(updated);
  };

  const copyURL = (url) => {
    navigator.clipboard.writeText(url);
    alert("URL Copied");
  };

  /** ---------------- EDIT MODE ---------------- */

  const startEditing = (item) => {
    setEditingId(item.id);
    setEditTempData({ ...item });
  };

  const saveEditChanges = () => {
    const updated = gallery.map((item) =>
      item.id === editingId ? editTempData : item
    );

    setGallery(updated);
    saveToStorage(updated);

    setEditingId(null);
    setEditTempData(null);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditTempData(null);
  };

  return (
    <section className="galleryWrapper">
      <div className="galleryContainer">
        <h2 className="galleryHeading">Gallery Manager</h2>

        {/* Add New Button */}
        <button className="newItemBtn" onClick={addNewCard}>
          <IoAddCircleOutline size={20} /> Add New Gallery Item
        </button>

        {/* Pending Cards */}
        {pendingItems.map((item) => (
          <div key={item.id} className="pendingCard">
            <label className="uploadBox">
              {item.imagePreview ? (
                <img
                  className="previewImg"
                  src={item.imagePreview}
                  alt="preview"
                />
              ) : (
                <div className="uploadPlaceholder">
                  <IoCloudUploadOutline size={26} />
                  <p>Click to upload</p>
                </div>
              )}
              <input
                hidden
                type="file"
                onChange={(e) => uploadImage(item.id, e.target.files[0])}
              />
            </label>

            <input
              className="galleryInput"
              placeholder="Image Name"
              value={item.name}
              onChange={(e) =>
                setPendingItems(
                  pendingItems.map((i) =>
                    i.id === item.id ? { ...i, name: e.target.value } : i
                  )
                )
              }
            />
            <input
              className="galleryInput"
              placeholder="ALT Text (Required)"
              value={item.alt}
              onChange={(e) =>
                setPendingItems(
                  pendingItems.map((i) =>
                    i.id === item.id ? { ...i, alt: e.target.value } : i
                  )
                )
              }
            />
            <input
              className="galleryInput"
              placeholder="Title (Optional)"
              value={item.title}
              onChange={(e) =>
                setPendingItems(
                  pendingItems.map((i) =>
                    i.id === item.id ? { ...i, title: e.target.value } : i
                  )
                )
              }
            />
            <input
              className="galleryInput"
              placeholder="Tag / Category (Optional)"
              value={item.tag}
              onChange={(e) =>
                setPendingItems(
                  pendingItems.map((i) =>
                    i.id === item.id ? { ...i, tag: e.target.value } : i
                  )
                )
              }
            />

            <div className="metaBox">
              <p>
                <strong>Size:</strong> {item.size || "-"}
              </p>
              <p>
                <strong>URL:</strong> {item.url || "-"}
              </p>
            </div>

            <button className="saveItemBtn" onClick={() => saveItem(item)}>
              <IoSaveOutline size={18} /> Save Item
            </button>
          </div>
        ))}

        {/* TABLE */}
        <h3 className="sectionTitle">Saved Gallery Items</h3>

        {gallery.length === 0 ? (
          <p className="empty">No gallery items yet.</p>
        ) : (
          <table className="galleryTable">
            <thead>
              <tr>
                <th>Image</th>
                <th>Name / ALT</th>
                <th>Size</th>
                <th>URL</th>
                <th>Tag</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {gallery.map((item) => (
                <tr key={item.id}>
                  <td>
                    <img src={item.imagePreview} className="tableImg" alt="" />
                  </td>

                  <td>
                    {editingId === item.id ? (
                      <>
                        <input
                          className="editInput"
                          value={editTempData.name}
                          onChange={(e) =>
                            setEditTempData({
                              ...editTempData,
                              name: e.target.value,
                            })
                          }
                        />
                        <input
                          className="editInput"
                          value={editTempData.alt}
                          onChange={(e) =>
                            setEditTempData({
                              ...editTempData,
                              alt: e.target.value,
                            })
                          }
                        />
                      </>
                    ) : (
                      <>
                        <strong>{item.name}</strong>
                        <br />
                        <small>{item.alt}</small>
                      </>
                    )}
                  </td>

                  <td>{item.size}</td>

                  <td>
                    <span className="urlText">{item.url}</span>
                    <button
                      className="copyBtn"
                      onClick={() => copyURL(item.url)}
                    >
                      <IoCopy />
                    </button>
                  </td>

                  <td>
                    {editingId === item.id ? (
                      <input
                        className="editInput"
                        value={editTempData.tag}
                        onChange={(e) =>
                          setEditTempData({
                            ...editTempData,
                            tag: e.target.value,
                          })
                        }
                      />
                    ) : (
                      item.tag || "-"
                    )}
                  </td>

                  <td className="actionBtns">
                    {editingId === item.id ? (
                      <>
                        <button
                          className="saveBtnSmall"
                          onClick={saveEditChanges}
                        >
                          Save
                        </button>
                        <button className="cancelBtn" onClick={cancelEdit}>
                          Cancel
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          className="editBtn"
                          onClick={() => startEditing(item)}
                        >
                          <IoPencil />
                        </button>
                        <button
                          className="deleteBtn"
                          onClick={() => deleteItem(item.id)}
                        >
                          <IoTrash size={18} />
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
};

export default GalleryManager;
