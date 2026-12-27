
function PostCard({ post, user, onLike, onComment, commentValue, onCommentChange, isLiked, formatDate, initial }) {
    return (
        <article className="post-card">
            <div className="post-header">
                <div className="profile-avatar">
                    {initial(post.username)}
                </div>

                <div className="post-author">
                    <h6>{post.username}</h6>
                    <span>{formatDate(post.createdAt)}</span>
                </div>

                <span className="post-menu">•••</span>
            </div>

            {post.text && (
                <p className="post-content">{post.text}</p>
            )}

            {post.image && (
                <img
                    src={post.image}
                    alt="Post"
                    className="post-image"
                />
            )}

            <div className="post-stats">
                <span>♥ {post.likes?.length || 0} likes</span>
                <span>{post.comments?.length || 0} comments</span>
            </div>

            <div className="post-actions">
                <button
                    className={`post-action ${isLiked ? "liked" : ""}`}
                    onClick={() => onLike(post._id)}
                >
                    {isLiked ? "♥ Liked" : "♡ Like"}
                </button>

                <button
                    className="post-action"
                    onClick={() =>
                        document.getElementById(`comment-${post._id}`)?.focus()
                    }
                >
                    ◯ Comment
                </button>
            </div>

            {post.comments?.length > 0 && (
                <div className="comments-list">
                    {post.comments.map((comment) => (
                        <div className="comment-item" key={comment._id}>
                            <div className="comment-avatar">
                                {initial(comment.username)}
                            </div>

                            <div className="comment-bubble">
                                <strong>{comment.username}</strong>
                                <span>{comment.text}</span>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <form
                className="comment-form"
                onSubmit={(e) => onComment(e, post._id)}
            >
                <div className="comment-avatar">
                    {initial(user?.username)}
                </div>

                <input
                    id={`comment-${post._id}`}
                    type="text"
                    placeholder="Write a comment..."
                    value={commentValue}
                    onChange={(e) => onCommentChange(post._id, e.target.value)}
                />

                <button type="submit" disabled={!commentValue?.trim()}>
                    Send ↗
                </button>
            </form>
        </article>
    );
}

export default PostCard;
