
import { useNavigate, useLocation } from "react-router-dom";

function Sidebar() {
    const navigate = useNavigate();
    const location = useLocation();

    return (
        <aside className="left-sidebar">
            <div className="sidebar-label">MENU</div>

            <nav className="sidebar-menu">
                <button
                    className={`sidebar-link ${location.pathname === "/" ? "active" : ""}`}
                    onClick={() => navigate("/")}
                >
                    <span>⌂</span> Home
                </button>

                <button
                    className={`sidebar-link ${location.pathname === "/explore" ? "active" : ""}`}
                    onClick={() => navigate("/explore")}
                >
                    <span>⌕</span> Explore
                </button>

                <button
                    className="sidebar-link"
                    onClick={() => window.alert("Notifications feature is coming soon!")}
                >
                    <span>♡</span> Notifications
                </button>

                <button
                    className={`sidebar-link ${location.pathname === "/profile" ? "active" : ""}`}
                    onClick={() => navigate("/profile")}
                >
                    <span>♙</span> My Profile
                </button>
            </nav>

            <div className="sidebar-divider" />

            <div className="sidebar-label">YOUR SPACE</div>

            <div className="sidebar-menu">
                <button
                    className="sidebar-link"
                    onClick={() => window.alert("Saved Posts feature is coming soon!")}
                >
                    <span>▣</span> Saved Posts
                </button>

                <button
                    className="sidebar-link"
                    onClick={() => window.alert("Communities feature is coming soon!")}
                >
                    <span>✦</span> Communities
                </button>
            </div>

            <div className="sidebar-community">
                <div className="community-glow">✦</div>
                <h6>Your community</h6>
                <p>Connect with people who share your interests.</p>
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
