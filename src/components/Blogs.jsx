
import React, { useEffect, useState } from "react";
import axios from "axios";
import Footer from "./common/Footer";
import "./Blogs.css";

function Blogs() {
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchBlogs = async () => {
        try {
            const response = await axios.get(
                "https://blog-portfolio-backend-1.onrender.com/api/blogs"
            );
            setBlogs(response.data);
        } catch (error) {
            console.log("Error fetching blogs:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        window.scrollTo(0, 0);
        fetchBlogs();
    }, []);

    const handleLike = async (blogId) => {
        try {
            await axios.patch(
                `https://blog-portfolio-backend-1.onrender.com/api/blogs/like/${blogId}`
            );
            fetchBlogs();
        } catch (error) {
            console.log("Error liking blog:", error);
        }
    };

    return (
        <div className="modern-blogs-page">
            <div className="blogs-glow blogs-glow-one"></div>
            <div className="blogs-glow blogs-glow-two"></div>

            <section className="blogs-hero">
                <span className="blogs-eyebrow">
                    <span className="eyebrow-line"></span>
                    IDEAS · STORIES · KNOWLEDGE
                </span>

                <h1>
                    Explore My <span>Blogs.</span>
                </h1>

                <p>
                    Thoughts, experiences and knowledge from my
                    continuous learning journey.
                </p>

                <div className="blogs-hero-bottom">
                    <span>DISCOVER SOMETHING NEW</span>
                    <span className="blogs-scroll">SCROLL TO EXPLORE ↓</span>
                </div>
            </section>

            <section className="blogs-content">
                <div className="blogs-section-heading">
                    <div>
                        <span className="blogs-mini-label">THE COLLECTION</span>
                        <h2>Latest Articles<span>.</span></h2>
                    </div>

                    <div className="blogs-count">
                        <span>{blogs.length.toString().padStart(2, "0")}</span>
                        <small>ARTICLES</small>
                    </div>
                </div>

                {loading ? (
                    <div className="blogs-loading">
                        <div className="blogs-spinner"></div>
                        <p>Loading amazing stories...</p>
                    </div>
                ) : blogs.length === 0 ? (
                    <div className="blogs-empty">
                        <div className="empty-icon">✦</div>
                        <h3>No stories yet.</h3>
                        <p>New articles will appear here soon. Stay tuned!</p>
                    </div>
                ) : (
                    <div className="modern-blogs-grid">
                        {blogs.map((blog, index) => (
                            <article className="modern-blog-card" key={blog._id}>
                                <div className="blog-card-top">
                                    <span className="blog-number">
                                        ARTICLE / {String(index + 1).padStart(2, "0")}
                                    </span>
                                    <span className="blog-card-symbol">✳</span>
                                </div>

                                <div className="blog-card-content">
                                    <span className="blog-card-category">
                                        PERSONAL BLOG
                                    </span>

                                    <h3>{blog.newTitle}</h3>

                                    <p className="blog-card-date">
                                        <span>◷</span> {blog.date}
                                    </p>

                                    <p className="blog-card-description">
                                        {blog.newContent}
                                    </p>
                                </div>

                                <div className="blog-card-footer">
                                    <span className="blog-read-label">
                                        SHARED WITH PASSION
                                    </span>

                                    <button
                                        className="blog-like-button"
                                        onClick={() => handleLike(blog._id)}
                                        aria-label="Like this blog"
                                    >
                                        <span className="like-heart">♥</span>
                                        <span>Like</span>
                                        <span className="like-count">
                                            {blog.likes || 0}
                                        </span>
                                    </button>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </section>

            <div className="blogs-bottom-text">
                <span>✦</span> KEEP LEARNING. KEEP CREATING.
            </div>

            <Footer />
        </div>
    );
}

export default Blogs;
