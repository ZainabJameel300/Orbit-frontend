import { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {faComment,faHeart,faBookmark} from "@fortawesome/free-regular-svg-icons";
import {faHeart as solidHeart,faBookmark as solidBookmark} from "@fortawesome/free-solid-svg-icons";
import { getAllPosts } from "../services/postService";
import {getUserBookmarks,createBookmark,deleteBookmark} from "../services/bookmarkService";
import {getPostLikes,createLike,deleteLike} from "../services/likeService";
import { getPostComments } from "../services/commentService";
import { useAuth } from "../context/AuthContext";
import "../styles/PostCard.css";


// function to convert the date 
function getPostTime(createdAt) {
    const date = new Date(createdAt);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    const postDate = new Date(date);
    postDate.setHours(0, 0, 0, 0);

    let displayDate;

    if (postDate.getTime() === today.getTime()) {
        displayDate = "Today";
    } else if (postDate.getTime() === yesterday.getTime()) {
        displayDate = "Yesterday";
    } else {
        displayDate = date.toLocaleDateString("en-GB");
    }

    const displayTime = date.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit"
    });

    return `${displayDate} · ${displayTime}`;
}


function PostCard() {
    const { user } = useAuth();

    const [posts, setPosts] = useState([]);
    const [bookmarkedPosts, setBookmarkedPosts] = useState([]);

    // Get all posts and the user's bookmarks
    useEffect(() => {
        async function loadPosts() {
            try {
                const response = await getAllPosts();
                setPosts(response);

                if (user) {
                    const bookmarks = await getUserBookmarks();

                    setBookmarkedPosts(
                        bookmarks.map(bookmark => bookmark.post?._id)
                    );
                }
            } catch (err) {
                console.log(err);
            }
        }

        loadPosts();
    }, [user]);

    return (
        <div className="posts-container">

            {posts.map((onePost) => (
                <PostItem
                    key={onePost._id}
                    onePost={onePost}
                    user={user}
                    isBookmarked={bookmarkedPosts.includes(onePost._id)}
                />
            ))}

        </div>
    );
}


// Display an individual post
function PostItem({ onePost, user, isBookmarked }) {

    const [isLiked, setIsLiked] = useState(false);
    const [isSaved, setIsSaved] = useState(isBookmarked);

    const [likes, setLikes] = useState(onePost.likesCount);
    const [bookmarks, setBookmarks] = useState(onePost.bookmarksCount);
    const [comments, setComments] = useState([]);

    const [showComments, setShowComments] = useState(false);

    const postId = onePost._id;
    const userId = user?._id || user?.id;

    // Check whether the logged-in user liked this post
    useEffect(() => {
        setIsSaved(isBookmarked);
    }, [isBookmarked]);

    useEffect(() => {
        async function loadLikes() {
            try {
                const response = await getPostLikes(postId);

                setIsLiked(
                    response.some(like =>
                        String(like.user?._id || like.user) === String(userId)
                    )
                );
            } catch (err) {
                console.log(err);
            }
        }

        if (userId) {
            loadLikes();
        }
    }, [postId, userId]);


    // Like or unlike a post
    async function handleLike() {
        if (!user) return;

        try {
            if (isLiked) {
                await deleteLike(postId);
                setIsLiked(false);
                setLikes(prev => prev - 1);
            } else {
                await createLike(postId);
                setIsLiked(true);
                setLikes(prev => prev + 1);
            }
        } catch (err) {
            console.log(err);
        }
    }


    // Bookmark or remove bookmark
    async function handleBookmark() {
        if (!user) return;

        try {
            if (isSaved) {
                await deleteBookmark(postId);
                setIsSaved(false);
                setBookmarks(prev => prev - 1);
            } else {
                await createBookmark(postId);
                setIsSaved(true);
                setBookmarks(prev => prev + 1);
            }
        } catch (err) {
            console.log(err);
        }
    }


    // Show or hide comments
    async function handleComments() {
        if (showComments) {
            setShowComments(false);
            return;
        }

        try {
            const response = await getPostComments(postId);
            setComments(response);
            setShowComments(true);
        } catch (err) {
            console.log(err);
        }
    }


    const authorName = onePost.author?.fullName || onePost.author?.username || "User";

    const initials = authorName
        .split(" ")
        .map(word => word.charAt(0))
        .slice(0, 2)
        .join("")
        .toUpperCase();


    return (
        <div className="main-container">

            {/* Post header */}
            <div className="post-header">

                <div className="avatar">
                    {initials}
                </div>

                <div className="post-author">
                    <h4>{authorName}</h4>

                    <span>
                        @{onePost.author?.username}
                        {" · "}
                        {getPostTime(onePost.createdAt)}
                    </span>
                </div>

            </div>


            {/* Post content */}
            <div className="post-content">
                <p>{onePost.content}</p>
            </div>


            {/* Post actions */}
            <div className="post-actions">

                {/* Comments */}
                <button
                    className="post-action"
                    onClick={handleComments}
                >
                    <FontAwesomeIcon icon={faComment} />
                    <span>{onePost.commentsCount}</span>
                </button>


                {/* Likes */}
                <button
                    className={`post-action ${isLiked ? "liked" : ""}`}
                    onClick={handleLike}
                    disabled={!user}
                >
                    <FontAwesomeIcon icon={isLiked ? solidHeart : faHeart} />
                    <span>{likes}</span>
                </button>


                {/* Bookmarks */}
                <button
                    className={`post-action ${isSaved ? "saved" : ""}`}
                    onClick={handleBookmark}
                    disabled={!user}
                >
                    <FontAwesomeIcon icon={isSaved ? solidBookmark : faBookmark} />
                    <span>{bookmarks}</span>
                </button>

            </div>


            {/* Comments section */}
            {showComments && (
                <div className="comments-section">

                    {comments.length === 0 ? (
                        <p>No comments yet.</p>
                    ) : (
                        comments.map(comment => (
                            <div key={comment._id} className="comment-item">
                                <strong>
                                    @{comment.author?.username || "User"}
                                </strong>
                                <p>{comment.text}</p>
                            </div>
                        ))
                    )}

                </div>
            )}

        </div>
    );
}

export default PostCard;
