import { Link } from "react-router"

function FollowNavigation({ profileId, activeTab, followersCount, followingCount }) {
    const tabStyle = {
        flex: 1,
        padding: "0.6em 0.25em",
        fontFamily: "Inter, sans-serif",
        fontSize: "0.85rem",
        fontWeight: 600,
        textAlign: "center",
        textDecoration: "none"
    }

    return (
        <div style={{ width: "min(32rem, calc(100% - 2em))", margin: "1em" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5em", padding: "0.25em 0.25em 0.75em" }}>
                <Link
                    to={`/profile/${profileId}`}
                    aria-label="Back to profile"
                    style={{ color: "#371b17", fontSize: "1.5rem", lineHeight: 1, textDecoration: "none" }}
                >
                    ←
                </Link>
                <h1 style={{ margin: 0, color: "#371b17", fontFamily: "Inter, sans-serif", fontSize: "1.25rem" }}>
                    {activeTab === "followers" ? "Followers" : "Following"}
                </h1>
            </div>
            <nav
                aria-label="Followers and following"
                style={{ display: "flex", borderBottom: "1px solid #eee7df" }}
            >
                <Link
                    to={`/profile/${profileId}/followers`}
                    aria-current={activeTab === "followers" ? "page" : undefined}
                    style={{
                        ...tabStyle,
                        borderBottom: activeTab === "followers" ? "3px solid #371b17" : "3px solid transparent",
                        color: activeTab === "followers" ? "#371b17" : "#8a817d"
                    }}
                >
                    Followers ({followersCount})
                </Link>
                <Link
                    to={`/profile/${profileId}/following`}
                    aria-current={activeTab === "following" ? "page" : undefined}
                    style={{
                        ...tabStyle,
                        borderBottom: activeTab === "following" ? "3px solid #371b17" : "3px solid transparent",
                        color: activeTab === "following" ? "#371b17" : "#8a817d"
                    }}
                >
                    Following ({followingCount})
                </Link>
            </nav>
        </div>
    )
}

export default FollowNavigation
