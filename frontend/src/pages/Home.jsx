
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import API from "../services/api";
import PostCard from "../components/PostCard";
import "./Home.css";
import CreatePost from "../components/CreatePost";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function Home() {
    const { user, token, logout } = useAuth();
    const navigate = useNavigate();

    // Posts and form states
    const [posts, setPosts] = useState([]);
    const [postText, setPostText] = useState("");
    const [selectedImage, setSelectedImage] = useState(null);
    const [imagePreview, setImagePreview] = useState("");

    // Pagination states
    const [currentPage, setCurrentPage] = useState(1);
    const [hasNextPage, setHasNextPage] = useState(false);
    const [loadingMore, setLoadingMore] = useState(false);

    const POSTS_PER_PAGE = 10;

    // Other UI states
    const [commentInputs, setCommentInputs] = useState({});
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");

    // Get first letter of username
    const initial = (name) =>
        name?.charAt(0)?.toUpperCase() || "U";

    // Fetch posts
    useEffect(() => {
        if (!token) {
            navigate("/login");
            return;
        }

        API.defaults.headers.common.Authorization = `Bearer ${token}`;

        const fetchPosts = async () => {
            try {
                const response = await API.get(
                    `/posts?page=1&limit=${POSTS_PER_PAGE}`
                );

                setPosts(response.data.posts || []);
                setCurrentPage(1);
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

    // Load more posts
    const handleLoadMore = async () => {
        if (loadingMore || !hasNextPage) return;

        setLoadingMore(true);
        setError("");

        try {
            const nextPage = currentPage + 1;

            const response = await API.get(
                `/posts?page=${nextPage}&limit=${POSTS_PER_PAGE}`
            );

            const newPosts = response.data.posts || [];

            setPosts((previous) => {
                const existingIds = new Set(
                    previous.map((post) => post._id)
                );

                const uniqueNewPosts = newPosts.filter(
                    (post) => !existingIds.has(post._id)
                );

                return [...previous, ...uniqueNewPosts];
            });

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

    // Logout
    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    // Create post
    const handleCreatePost = async (e) => {
        e.preventDefault();

        if (!postText.trim() && !selectedImage) {
            setError("Please write something or select an image.");
            return;
        }

        setSubmitting(true);
        setError("");

        try {
            const formData = new FormData();
            formData.append("text", postText);

            if (selectedImage) {
                formData.append("image", selectedImage);
            }

            const response = await API.post("/posts", formData);

            if (response.data.post) {
                setPosts((previous) => [
                    response.data.post,
                    ...previous,
                ]);
            }

            setPostText("");
            setSelectedImage(null);
            setImagePreview("");

            const imageInput = document.getElementById("post-image");
            if (imageInput) imageInput.value = "";
        } catch (err) {
            setError(
                err.response?.data?.message || "Could not create post."
            );
        } finally {
            setSubmitting(false);
        }
    };

    // Like and unlike post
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
            setError(
                err.response?.data?.message || "Could not update like."
            );
        }
    };

    // Add comment
    const handleComment = async (e, postId) => {
        e.preventDefault();

        const commentText = commentInputs[postId]?.trim();

        if (!commentText) return;

        try {
            const response = await API.post(
                `/posts/${postId}/comment`,
                { text: commentText }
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
            setError(
                err.response?.data?.message || "Could not add comment."
            );
        }
    };

    // Check whether current user liked a post
    const isLikedByCurrentUser = (post) =>
        post.likes?.some(
            (like) =>
                like.user?.toString() === user?._id?.toString()
        );

    // Search and filter posts
    const filteredPosts = useMemo(() => {
        const term = search.trim().toLowerCase();

        if (!term) return posts;

        return posts.filter((post) =>
            `${post.username} ${post.text}`
                .toLowerCase()
                .includes(term)
        );
    }, [posts, search]);

    // Format post date
    const formatDate = (date) => {
        if (!date) return "Recently";
        return new Date(date).toLocaleString();
    };

    return (
        <div className="social-app">

            {/* Navigation */}
            <Navbar
                user={user}
                search={search}
                setSearch={setSearch}
                handleLogout={handleLogout}
            />

            {/* Main Layout */}
            <div className="social-layout">

                {/* Left Sidebar */}
                <Sidebar />

                {/* Center Feed */}
                <main className="feed-section">

                    {/* Feed Heading */}
                    <div className="feed-heading">
                        <div>
                            <div className="eyebrow">
                                YOUR COMMUNITY
                            </div>

                            <h1>
                                News Feed
                                <span className="heading-dot">.</span>
                            </h1>

                            <p>
                                Discover what your community is talking about.
                            </p>
                        </div>

                        <div className="live-indicator">
                            <span /> LIVE
                        </div>
                    </div>

                    {/* Error Message */}
                    {error && (
                        <div className="social-error">
                            {error}
                            <button onClick={() => setError("")}>
                                ✕
                            </button>
                        </div>
                    )}


                    {/* Create Post */}
                    <CreatePost
                        user={user}
                        postText={postText}
                        setPostText={setPostText}
                        selectedImage={selectedImage}
                        setSelectedImage={setSelectedImage}
                        imagePreview={imagePreview}
                        setImagePreview={setImagePreview}
                        submitting={submitting}
                        handleCreatePost={handleCreatePost}
                        setError={setError}
                    />

                    {/* Posts Heading */}
                    <div className="posts-heading">
                        <div>
                            <span className="section-kicker">
                                THE COMMUNITY
                            </span>
                            <h2>Recent posts</h2>
                        </div>

                        <span className="post-count">
                            {filteredPosts.length} POSTS
                        </span>
                    </div>

                    {/* Feed */}
                    {loading ? (
                        <div className="empty-feed">
                            <div className="loading-dot" />
                            <p>Loading your community...</p>
                        </div>
                    ) : filteredPosts.length === 0 ? (
                        <div className="empty-feed">
                            <div className="empty-icon">✦</div>

                            <h5>
                                {search
                                    ? "No matching posts"
                                    : "Your feed is waiting"}
                            </h5>

                            <p>
                                {search
                                    ? "Try another search term."
                                    : "Be the first to share something with the community."}
                            </p>
                        </div>
                    ) : (
                        filteredPosts.map((post) => (
                            <PostCard
                                key={post._id}
                                post={post}
                                user={user}
                                onLike={handleLike}
                                onComment={handleComment}
                                commentValue={
                                    commentInputs[post._id] || ""
                                }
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

                    {/* Load More Posts */}
                    {!loading &&
                        filteredPosts.length > 0 &&
                        hasNextPage && (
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

                {/* Right Sidebar */}
                <aside className="right-sidebar">

                    <section className="right-panel welcome-panel">
                        <span className="section-kicker">
                            YOUR SPACE
                        </span>

                        <div className="welcome-art">✦</div>

                        <h3>
                            Welcome back,
                            <br />
                            {user?.username || "friend"}.
                        </h3>

                        <p>
                            Your community is better with you in it.
                        </p>
                    </section>

                    <section className="right-panel">
                        <div className="panel-heading">
                            <h5>Trending topics</h5>
                            <span>↗</span>
                        </div>

                        <div className="trending-item">
                            <span className="trend-number">01</span>
                            <div>
                                <strong>#WebDevelopment</strong>
                                <small>Technology</small>
                            </div>
                        </div>

                        <div className="trending-item">
                            <span className="trend-number">02</span>
                            <div>
                                <strong>#ReactJS</strong>
                                <small>Programming</small>
                            </div>
                        </div>

                        <div className="trending-item">
                            <span className="trend-number">03</span>
                            <div>
                                <strong>#Community</strong>
                                <small>Social</small>
                            </div>
                        </div>
                    </section>

                    <section className="right-panel community-panel">
                        <div className="community-icon">✧</div>

                        <h5>Make connections.</h5>

                        <p>
                            Share ideas, discover new perspectives and grow together.
                        </p>
                    </section>

                    <div className="right-footer">
                        About · Privacy · Terms · Help
                    </div>
                </aside>
            </div>
        </div>
    );
}

export default Home;
