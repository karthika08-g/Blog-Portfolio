
import React, { useState, useEffect } from "react";
import { auth } from "../config/firebase";
import { onAuthStateChanged } from "firebase/auth";
import "./Admin.css";

const API = "https://blog-portfolio-backend-1.onrender.com/api/blogs";
const ADMIN_EMAIL = "gkarthika117@gmail.com";

function Admin() {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  const [blogs, setBlogs] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const fetchBlogs = async () => {
    setFetchLoading(true);

    try {
      const response = await fetch(API);

      if (!response.ok) {
        throw new Error("Unable to load blogs");
      }

      const data = await response.json();
      setBlogs(data);
    } catch (error) {
      console.log("Error fetching blogs:", error);
    } finally {
      setFetchLoading(false);
    }
  };

  useEffect(() => {
    if (user?.email === ADMIN_EMAIL) {
      fetchBlogs();
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const token = await user.getIdToken();

      const url = editingId
        ? `${API}/${editingId}`
        : API;

      const response = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          newTitle: title,
          newContent: content,
          date: new Date().toLocaleDateString(),
          likes: 0,
        }),
      });

      if (!response.ok) {
        throw new Error("Operation failed. Please try again.");
      }

      alert(editingId ? "Blog updated!" : "Blog published!");

      setTitle("");
      setContent("");
      setEditingId(null);
      await fetchBlogs();
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (blog) => {
    setTitle(blog.newTitle);
    setContent(blog.newContent);
    setEditingId(blog._id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this blog?"
    );

    if (!confirmDelete) return;

    try {
      const token = await user.getIdToken();

      const response = await fetch(`${API}/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error("Failed to delete blog");
      }

      alert("Blog deleted successfully!");
      await fetchBlogs();
    } catch (error) {
      alert(error.message);
    }
  };

  const handleCancel = () => {
    setTitle("");
    setContent("");
    setEditingId(null);
  };

  if (authLoading) {
    return (
      <div className="admin-loading-page">
        <div className="admin-loader"></div>
        <p>Verifying administrator access...</p>
      </div>
    );
  }

  if (!user || user.email !== ADMIN_EMAIL) {
    return (
      <div className="admin-denied-page">
        <div className="denied-icon">!</div>
        <h2>Access Restricted</h2>
        <p>You don't have permission to access this dashboard.</p>
      </div>
    );
  }

  return (
    <div className="modern-admin-page">
      <div className="admin-bg-glow"></div>

      <div className="admin-wrapper">
        <header className="admin-header">
          <div>
            <span className="admin-eyebrow">CONTROL CENTER</span>
            <h1>Dashboard<span>.</span></h1>
            <p>Manage your content and share your ideas.</p>
          </div>

          <div className="admin-profile">
            <div className="admin-avatar">K</div>
            <div>
              <strong>Administrator</strong>
              <small>ONLINE</small>
            </div>
            <span className="admin-online-dot"></span>
          </div>
        </header>

        <section className="admin-stats">
          <div className="admin-stat-card">
            <span className="stat-icon">▤</span>
            <div>
              <small>TOTAL ARTICLES</small>
              <h2>{blogs.length.toString().padStart(2, "0")}</h2>
            </div>
            <span className="stat-decoration">01</span>
          </div>

          <div className="admin-stat-card">
            <span className="stat-icon">♥</span>
            <div>
              <small>TOTAL LIKES</small>
              <h2>
                {blogs.reduce(
                  (total, blog) => total + (Number(blog.likes) || 0),
                  0
                )}
              </h2>
            </div>
            <span className="stat-decoration">02</span>
          </div>

          <div className="admin-stat-card">
            <span className="stat-icon">✦</span>
            <div>
              <small>ACCOUNT STATUS</small>
              <h2 className="stat-active">Active</h2>
            </div>
            <span className="stat-decoration">03</span>
          </div>
        </section>

        <section className="admin-editor-section">
          <div className="admin-section-title">
            <div>
              <span className="admin-eyebrow">
                CONTENT MANAGEMENT
              </span>
              <h2>{editingId ? "Edit Article" : "Create Something New"}</h2>
            </div>

            <span className="editor-badge">
              {editingId ? "EDIT MODE" : "NEW ARTICLE"}
            </span>
          </div>

          <form className="admin-editor" onSubmit={handleSubmit}>
            <div className="admin-field">
              <label>ARTICLE TITLE</label>
              <input
                type="text"
                placeholder="Give your article a powerful title..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div className="admin-field">
              <div className="content-label">
                <label>ARTICLE CONTENT</label>
                <span>{content.length} characters</span>
              </div>

              <textarea
                placeholder="Start writing your thoughts here..."
                rows="9"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                required
              />
            </div>

            <div className="admin-editor-footer">
              <p>
                <span>✦</span> Create. Share. Inspire.
              </p>

              <div className="admin-editor-actions">
                {editingId && (
                  <button
                    type="button"
                    className="admin-cancel-btn"
                    onClick={handleCancel}
                  >
                    Cancel
                  </button>
                )}

                <button
                  type="submit"
                  className="admin-publish-btn"
                  disabled={loading}
                >
                  {loading
                    ? "Please wait..."
                    : editingId
                    ? "Update Article"
                    : "Publish Article"}
                  <span>↗</span>
                </button>
              </div>
            </div>
          </form>
        </section>

        <section className="admin-manage-section">
          <div className="admin-section-title">
            <div>
              <span className="admin-eyebrow">YOUR CONTENT</span>
              <h2>Manage Articles<span>.</span></h2>
            </div>

            <span className="admin-total-badge">
              {blogs.length} ARTICLES
            </span>
          </div>

          {fetchLoading ? (
            <div className="admin-empty">
              <div className="admin-loader"></div>
              <p>Loading articles...</p>
            </div>
          ) : blogs.length === 0 ? (
            <div className="admin-empty">
              <span>✧</span>
              <h3>No articles published yet</h3>
              <p>Your published articles will appear here.</p>
            </div>
          ) : (
            <div className="admin-blog-list">
              {blogs.map((blog, index) => (
                <article className="admin-blog-item" key={blog._id}>
                  <div className="admin-blog-number">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <div className="admin-blog-info">
                    <span className="admin-blog-label">
                      PUBLISHED ARTICLE
                    </span>
                    <h3>{blog.newTitle}</h3>
                    <p className="admin-blog-date">
                      {blog.date} · {blog.likes || 0} likes
                    </p>
                    <p className="admin-blog-preview">
                      {blog.newContent}
                    </p>
                  </div>

                  <div className="admin-blog-actions">
                    <button
                      className="admin-edit-btn"
                      onClick={() => handleEdit(blog)}
                    >
                      Edit ↗
                    </button>

                    <button
                      className="admin-delete-btn"
                      onClick={() => handleDelete(blog._id)}
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <footer className="admin-footer">
          <span>© 2026 KARTHIKA</span>
          <span>BUILT WITH PASSION <b>✦</b></span>
        </footer>
      </div>
    </div>
  );
}

export default Admin;
