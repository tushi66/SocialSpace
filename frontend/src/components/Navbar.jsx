
function Navbar({ user, search, setSearch, handleLogout }) {
    const initial = (name) =>
        name?.charAt(0)?.toUpperCase() || "U";

    return (
        <header className="social-navbar">
            <div className="navbar-left">
                <div className="social-brand">
                    <span className="brand-icon">S</span>
                    <span>
                        social<span className="brand-highlight">space</span>
                    </span>
                </div>
            </div>

            <div className="navbar-search">
                <span>⌕</span>
                <input
                    type="search"
                    placeholder="Search posts or people..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                <kbd>⌘ K</kbd>
            </div>

            <div className="navbar-profile">
                <div className="online-indicator" />

                <div className="profile-avatar">
                    {initial(user?.username)}
                </div>

                <div className="profile-details">
                    <strong>{user?.username || "User"}</strong>
                    <span>Member</span>
                </div>

                <button
                    className="logout-btn"
                    onClick={handleLogout}
                >
                    Logout ↗
                </button>
            </div>
        </header>
    );
}

export default Navbar;
