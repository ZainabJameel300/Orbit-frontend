function ProfileContentNavigation({ activeTab, onTabChange }) {
    const tabs = [
        { id: "posts", label: "Posts" },
        { id: "likes", label: "Likes" },
        { id: "bookmarks", label: "Bookmarks" }
    ]

    return (
        <nav
            className="profile-content-navigation"
            aria-label="Profile content"
            role="tablist"
        >
            {tabs.map((tab) => (
                <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    onClick={() => onTabChange(tab.id)}
                    className="profile-content-tab"
                >
                    {tab.label}
                </button>
            ))}
        </nav>
    )
}

export default ProfileContentNavigation
