
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import API from "../services/api";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import PostCard from "../components/PostCard";
import "./Home.css";

function Profile() {
    const { user, token, logout } = useAuth();
    const navigate = useNavigate();

    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [commentInputs, setCommentInputs] = useState({});

    const initial = (name) =>
        name?.charAt(0)?.toUpperCase() || "U";

    const formatDate = (date) =>
        date ? new Date(date).toLocaleString() : "Recently";

    useEffect(() => {
        if (!token) {
            navigate("/login");
            return;
        }

        API.defaults.headers.common.Authorization = `Bearer ${token}`;

        const fetchMyPosts = async () => {
            try {
                const response = await API.get("/posts/my-posts?page=1&limit=50");
                setPosts(response.data.posts || []);
            } catch (err) {
                setError(
                    err.response?.data?.message || "Unable to load your posts."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchMyPosts();
    }, [token, navigate]);

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    const handleLike = async (postId) => {
        try {
            const response = await API.put(`/posts/${postId}/like`);

            setPosts((previous) =>
                previous.map((post) =>
                    post._id === postId
                        ? { ...post, likes: response.data.likes }
                        : post
                )
            );
        } catch (err) {
            setError(err.response?.data?.message || "Could not update like.");
        }
    };

    const handleComment = async (e, postId) => {
        e.preventDefault();

        const text = commentInputs[postId]?.trim();
        if (!text) return;

        try {
            const response = await API.post(
                `/posts/${postId}/comment`,
                { text }
            );

            setPosts((previous) =>
                previous.map((post) =>
                    post._id === postId
                        ? { ...post, comments: response.data.comments }
                        : post
                )
            );

            setCommentInputs((previous) => ({
                ...previous,
                [postId]: "",
            }));
        } catch (err) {
            setError(err.response?.data?.message || "Could not add comment.");
        }
    };

    const isLikedByCurrentUser = (post) =>
        post.likes?.some(
            (like) => like.user?.toString() === user?._id?.toString()
        );

    return (
        <div className="social-app">
            <Navbar
                user={user}
                search=""
                setSearch={() => {}}
                handleLogout={handleLogout}
            />

            <div className="social-layout">
                <Sidebar />

                <main className="feed-section">
                    <div className="feed-heading">
                        <div>
                            <div className="eyebrow">YOUR SPACE</div>
                            <h1>
                                My Profile<span className="heading-dot">.</span>
                            </h1>
                            <p>Your personal space on SocialSpace.</p>
                        </div>
                    </div>

                    {error && (
                        <div className="social-error">
                            {error}
                            <button onClick={() => setError("")}>✕</button>
                        </div>
                    )}

                    <section className="right-panel welcome-panel">
                        <div className="profile-avatar">
                            {initial(user?.username)}
                        </div>

                        <h3>{user?.username || "User"}</h3>
                        <p>{user?.email || "No email available"}</p>

                        <div className="post-count">
                            {posts.length} POSTS
                        </div>
                    </section>

                    <div className="posts-heading">
                        <div>
                            <span className="section-kicker">YOUR ACTIVITY</span>
                            <h2>My Posts</h2>
                        </div>

                        <span className="post-count">
                            {posts.length} POSTS
                        </span>
                    </div>

                    {loading ? (
                        <div className="empty-feed">
                            <div className="loading-dot" />
                            <p>Loading your posts...</p>
                        </div>
                    ) : posts.length === 0 ? (
                        <div className="empty-feed">
                            <div className="empty-icon">✦</div>
                            <h5>No posts yet</h5>
                            <p>Share your first post with the community.</p>
                            <button
                                className="load-more-btn"
                                onClick={() => navigate("/")}
                            >
                                Go to Home
                            </button>
                        </div>
                    ) : (
                        posts.map((post) => (
                            <PostCard
                                key={post._id}
                                post={post}
                                user={user}
                                onLike={handleLike}
                                onComment={handleComment}
                                commentValue={commentInputs[post._id] || ""}
                                onCommentChange={(postId, value) =>
                                    setCommentInputs((previous) => ({
                                        ...previous,
                                        [postId]: value,
                                    }))
                                }
                                isLiked={isLikedByCurrentUser(post)}
                                formatDate={formatDate}
                                initial={initial}
                            />
                        ))
                    )}
                </main>
            </div>
        </div>
    );
}

export default Profile;
