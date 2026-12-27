
function Sidebar() {
    return (
        <aside className="left-sidebar">
            <div className="sidebar-label">MENU</div>

            <nav className="sidebar-menu">
                <button className="sidebar-link active">
                    <span>⌂</span> Home
                </button>

                <button className="sidebar-link">
                    <span>⌕</span> Explore
                </button>

                <button className="sidebar-link">
                    <span>♡</span> Notifications
                </button>

                <button className="sidebar-link">
                    <span>♙</span> My Profile
                </button>
            </nav>

            <div className="sidebar-divider" />

            <div className="sidebar-label">YOUR SPACE</div>

            <div className="sidebar-menu">
                <button className="sidebar-link">
                    <span>▣</span> Saved Posts
                </button>

                <button className="sidebar-link">
                    <span>✦</span> Communities
                </button>
            </div>

            <div className="sidebar-community">
                <div className="community-glow">✦</div>

                <h6>Your community</h6>

                <p>
                    Connect with people who share your interests.
                </p>
            </div>

            <div className="sidebar-footer">
                <strong>SocialSpace</strong>
                <span>Connect. Share. Discover.</span>
                <span>© 2026 SocialSpace</span>
            </div>
        </aside>
    );
}

export default Sidebar;
