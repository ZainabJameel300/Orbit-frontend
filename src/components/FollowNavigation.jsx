import { Link } from "react-router"

function FollowNavigation({ profileId, activeTab, followersCount, followingCount }) {
    return (
        <div className="follow-navigation">
            <div className="follow-navigation-heading">
                <Link
                    to={`/profile/${profileId}`}
                    aria-label="Back to profile"
                    className="follow-navigation-back"
                >
                    ←
                </Link>
                <h1 className="follow-navigation-title">
                    {activeTab === "followers" ? "Followers" : "Following"}
                </h1>
            </div>
            <nav className="follow-navigation-tabs" aria-label="Followers and following">
                <Link
                    className="follow-navigation-tab"
                    to={`/profile/${profileId}/followers`}
                    aria-current={activeTab === "followers" ? "page" : undefined}
                >
                    Followers ({followersCount})
                </Link>
                <Link
                    className="follow-navigation-tab"
                    to={`/profile/${profileId}/following`}
                    aria-current={activeTab === "following" ? "page" : undefined}
                >
                    Following ({followingCount})
                </Link>
            </nav>
        </div>
    )
}

export default FollowNavigation
