
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import API from "../services/api";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import PostCard from "../components/PostCard";
import "./Home.css";

function Explore() {
    const { user, token, logout } = useAuth();
    const navigate = useNavigate();

    const [posts, setPosts] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [loadingMore, setLoadingMore] = useState(false);
    const [error, setError] = useState("");
    const [commentInputs, setCommentInputs] = useState({});
    const [currentPage, setCurrentPage] = useState(1);
    const [hasNextPage, setHasNextPage] = useState(false);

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

        const fetchPosts = async () => {
            try {
                const response = await API.get("/posts?page=1&limit=10");

                setPosts(response.data.posts || []);
                setHasNextPage(
                    response.data.pagination?.hasNextPage || false
                );
            } catch (err) {
                setError(
                    err.response?.data?.message || "Unable to load posts."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchPosts();
    }, [token, navigate]);

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    const handleLoadMore = async () => {
        if (loadingMore || !hasNextPage) return;

        setLoadingMore(true);

        try {
            const nextPage = currentPage + 1;
            const response = await API.get(
                `/posts?page=${nextPage}&limit=10`
            );

            setPosts((previous) => [
                ...previous,
                ...(response.data.posts || []),
            ]);

            setCurrentPage(nextPage);
            setHasNextPage(
                response.data.pagination?.hasNextPage || false
            );
        } catch (err) {
            setError(
                err.response?.data?.message || "Unable to load more posts."
            );
        } finally {
            setLoadingMore(false);
        }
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

    const filteredPosts = useMemo(() => {
        const term = search.trim().toLowerCase();

        if (!term) return posts;

        return posts.filter((post) =>
            `${post.username} ${post.text}`
                .toLowerCase()
                .includes(term)
        );
    }, [posts, search]);

    return (
        <div className="social-app">
            <Navbar
                user={user}
                search={search}
                setSearch={setSearch}
                handleLogout={handleLogout}
            />

            <div className="social-layout">
                <Sidebar />

                <main className="feed-section">
                    <div className="feed-heading">
                        <div>
                            <div className="eyebrow">DISCOVER</div>
                            <h1>
                                Explore<span className="heading-dot">.</span>
                            </h1>
                            <p>Discover posts and ideas from your community.</p>
                        </div>
                    </div>

                    {error && (
                        <div className="social-error">
                            {error}
                            <button onClick={() => setError("")}>✕</button>
                        </div>
                    )}

                    <div className="posts-heading">
                        <div>
                            <span className="section-kicker">COMMUNITY</span>
                            <h2>Explore posts</h2>
                        </div>

                        <span className="post-count">
                            {filteredPosts.length} POSTS
                        </span>
                    </div>

                    {loading ? (
                        <div className="empty-feed">
                            <div className="loading-dot" />
                            <p>Discovering posts...</p>
                        </div>
                    ) : filteredPosts.length === 0 ? (
                        <div className="empty-feed">
                            <div className="empty-icon">✦</div>
                            <h5>No posts found</h5>
                            <p>Try a different search term.</p>
                        </div>
                    ) : (
                        filteredPosts.map((post) => (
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

                    {!loading && hasNextPage && (
                        <div className="load-more-wrapper">
                            <button
                                className="load-more-btn"
                                onClick={handleLoadMore}
                                disabled={loadingMore}
                            >
                                {loadingMore
                                    ? "Loading..."
                                    : "Load More Posts ↓"}
                            </button>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
}

export default Explore;
