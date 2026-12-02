import { Link } from "react-router"
import "../styles/PostCard.css"

function ProfileActivityPosts({ posts, isLoading, error, emptyMessage }) {
    return (
        <div className="posts-container">
            {error && <p role="alert">{error}</p>}
            {isLoading && <p>Loading posts...</p>}
            {!isLoading && !error && posts.length === 0 && <p>{emptyMessage}</p>}
            {!isLoading && posts.map((post) => {
                const authorName = post.author?.fullName || post.author?.username || "User"
                const initials = authorName
                    .split(" ")
                    .map((word) => word.charAt(0))
                    .slice(0, 2)
                    .join("")
                    .toUpperCase()

                return (
                    <Link
                        key={post._id}
                        to={`/post/${post._id}`}
                        className="main-container profile-activity-post"
                    >
                        <div className="post-header">
                            {post.author?.profileImage ? (
                                <img src={post.author.profileImage} alt="" className="avatar" />
                            ) : (
                                <div className="avatar">{initials}</div>
                            )}
                            <div className="post-author">
                                <h4>{authorName}</h4>
                                <span>@{post.author?.username}</span>
                            </div>
                        </div>
                        <div className="post-content">
                            <p>{post.content}</p>
                            {post.image && <img src={post.image} alt="Post" className="post-image" />}
                        </div>
                    </Link>
                )
            })}
        </div>
    )
}

export default ProfileActivityPosts
