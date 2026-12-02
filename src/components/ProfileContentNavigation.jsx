function ProfileContentNavigation({ activeTab, onTabChange }) {
    const tabs = [
        { id: "posts", label: "Posts" },
        { id: "likes", label: "Likes" },
        { id: "bookmarks", label: "Bookmarks" }
    ]

    return (
        <nav
            aria-label="Profile content"
            role="tablist"
            style={{
                display: "flex",
                width: "min(100%, 28rem)",
                borderBottom: "1px solid #eee7df"
            }}
        >
            {tabs.map((tab) => (
                <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    onClick={() => onTabChange(tab.id)}
                    style={{
                        flex: 1,
                        padding: "0.55em 0.4em",
                        border: "none",
                        borderBottom: activeTab === tab.id ? "3px solid #371b17" : "3px solid transparent",
                        background: "transparent",
                        color: activeTab === tab.id ? "#371b17" : "#8a817d",
                        fontFamily: "Inter, sans-serif",
                        fontSize: "0.85rem",
                        fontWeight: 600,
                        cursor: "pointer"
                    }}
                >
                    {tab.label}
                </button>
            ))}
        </nav>
    )
}

export default ProfileContentNavigation
