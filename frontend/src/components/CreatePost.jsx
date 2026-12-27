
function CreatePost({
    user,
    postText,
    setPostText,
    selectedImage,
    setSelectedImage,
    imagePreview,
    setImagePreview,
    submitting,
    handleCreatePost,
    setError,
}) {
    const initial = (name) =>
        name?.charAt(0)?.toUpperCase() || "U";

    const handleImageChange = (e) => {
        const file = e.target.files?.[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            setError("Please select a valid image.");
            e.target.value = "";
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setError("Image must be smaller than 5 MB.");
            e.target.value = "";
            return;
        }

        setError("");

        if (imagePreview) {
            URL.revokeObjectURL(imagePreview);
        }

        setSelectedImage(file);
        setImagePreview(URL.createObjectURL(file));
    };

    const removeImage = () => {
        if (imagePreview) {
            URL.revokeObjectURL(imagePreview);
        }

        setSelectedImage(null);
        setImagePreview("");

        const input = document.getElementById("post-image");

        if (input) input.value = "";
    };

    return (
        <section className="create-post-card">
            <div className="section-topline">
                <span className="section-kicker">
                    CREATE SOMETHING
                </span>

                <span className="post-visibility">
                    ◉ Public
                </span>
            </div>

            <div className="create-post-header">
                <div className="profile-avatar large">
                    {initial(user?.username)}
                </div>

                <div>
                    <h6>{user?.username || "User"}</h6>
                    <p>What's on your mind today?</p>
                </div>
            </div>

            <form onSubmit={handleCreatePost}>
                <textarea
                    className="post-textarea"
                    placeholder="Share an idea, a moment, or something interesting..."
                    value={postText}
                    onChange={(e) => setPostText(e.target.value)}
                    rows="3"
                />

                <div className="image-upload-section">
                    <label
                        htmlFor="post-image"
                        className="image-upload-label"
                    >
                        <span>▧</span> Add a photo
                    </label>

                    <input
                        id="post-image"
                        type="file"
                        accept="image/*"
                        hidden
                        onChange={handleImageChange}
                    />

                    {imagePreview && (
                        <div className="image-preview">
                            <img
                                src={imagePreview}
                                alt="Selected preview"
                            />

                            <button
                                type="button"
                                onClick={removeImage}
                            >
                                Remove image ✕
                            </button>
                        </div>
                    )}
                </div>

                <div className="create-post-footer">
                    <span className="post-hint">
                        ✦ Your voice matters here.
                    </span>

                    <button
                        type="submit"
                        className="publish-btn"
                        disabled={
                            submitting ||
                            (!postText.trim() && !selectedImage)
                        }
                    >
                        {submitting ? "Publishing..." : "Publish post ↗"}
                    </button>
                </div>
            </form>
        </section>
    );
}

export default CreatePost;
