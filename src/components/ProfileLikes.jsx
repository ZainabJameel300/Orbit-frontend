import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { Link } from "react-router";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import ProfileEmptyState from "./ProfileEmptyState";
import { SkeletonWrapper } from "react-skeletonify";
import "react-skeletonify/dist/index.css";
import {
  faComment,
  faHeart,
  faBookmark,
} from "@fortawesome/free-regular-svg-icons";
import {
  faHeart as solidHeart,
  faBookmark as solidBookmark,
} from "@fortawesome/free-solid-svg-icons";
import { getUserLikes } from "../services/likeService";
import {
  getUserBookmarks,
  createBookmark,
  deleteBookmark,
} from "../services/bookmarkService";
import { getPostLikes, createLike, deleteLike } from "../services/likeService";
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
    minute: "2-digit",
  });

  return `${displayDate} · ${displayTime}`;
}

//this is a dummy post , because for the skeleton loader it needs some data at the begining and the post are set to an empty array at the beginign 
const dummyPost = {
  author: {
    _id: "dummy-user",
    fullName: "Example User",
    username: "exampleuser",
  },
  content: "This is a placeholder for the post content while loading.",
  createdAt: new Date(),
  likesCount: 0,
  bookmarksCount: 0,
  commentsCount: 0,
};

const dummyPosts = [
  { ...dummyPost, _id: "dummy-1" },
  { ...dummyPost, _id: "dummy-2" },
  { ...dummyPost, _id: "dummy-3" },
]; 

function ProfileLikes() {
  const { user } = useAuth();
  const { profileId } = useParams();

  const [posts, setPosts] = useState([]);
  const [bookmarkedPosts, setBookmarkedPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadPosts() {
      try {
        setIsLoading(true);
        setError("");
        const likes = await getUserLikes(profileId);
        setPosts(likes.map((like) => like.post).filter(Boolean));

        if (user) {
          const bookmarks = await getUserBookmarks();

          setBookmarkedPosts(
            bookmarks.map((bookmark) => bookmark.post?._id)
          );
        }
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load posts");
      } finally {
        setIsLoading(false);
      }
    }

    if (profileId) loadPosts();
  }, [profileId, user]);

  return (
  <SkeletonWrapper loading={isLoading}>
    <div className="posts-container">
      {error && <p role="alert">{error}</p>}
      {(isLoading ? dummyPosts : posts).map((onePost) => (
        <PostItem
          key={onePost._id}
          onePost={onePost}
          user={isLoading ? null : user}
          isBookmarked={bookmarkedPosts.includes(onePost._id)}
          onUnlike={
            String(user?._id) === String(profileId)
              ? (postId) =>
                  setPosts((currentPosts) =>
                    currentPosts.filter((post) => post._id !== postId)
                  )
              : undefined
          }
        />
      ))}
      {!isLoading && !error && posts.length === 0 && (
        <ProfileEmptyState
          icon={faHeart}
          title="No liked posts yet"
          description="Posts liked by this profile will appear here."
        />
      )}
    </div>
  </SkeletonWrapper>
);
}

// Display an individual post (this is a component kinda a componenet inside a component type thing)
function PostItem({ onePost, user, isBookmarked, onUnlike }) {
  //controls the appearance of the liked post
  const [isLiked, setIsLiked] = useState(false);
  //this gets if the user has this post bookmarked or not 
  const [isSaved, setIsSaved] = useState(isBookmarked);
  //this sets the number of likes each post has (saved in each post object as likesCount)
  const [likes, setLikes] = useState(Number(onePost.likesCount) || 0);
  //this sets the number of bookmarks each post has (saved in each post object as bookmarksCount)
  const [bookmarks, setBookmarks] = useState(Number(onePost.bookmarksCount) || 0);
  const [commentsCount, setCommentsCount] = useState(Number(onePost.commentsCount) || 0);
  const [comments, setComments] = useState([]);

  const [showComments, setShowComments] = useState(false);

  const postId = onePost._id;
  const userId = user?._id;
  const navigate = useNavigate();

  // Check whether the logged-in user liked this post
  useEffect(() => {
    setIsSaved(isBookmarked);
  }, [isBookmarked]);

  useEffect(() => {
    setLikes(Number(onePost.likesCount) || 0);
    setBookmarks(Number(onePost.bookmarksCount) || 0);
    setCommentsCount(Number(onePost.commentsCount) || 0);
  }, [onePost.likesCount, onePost.bookmarksCount, onePost.commentsCount]);

  useEffect(() => {
    async function loadLikes() {
      if (!userId) {
        setIsLiked(false);
        return;
      }

      try {
        const response = await getPostLikes(postId);
        const likedUserIds = response.map((like) => like.user?._id);
        setIsLiked(likedUserIds.includes(userId));
      } catch (err) {
        console.log(err);
      }
    }

    loadLikes();
  }, [postId, userId]);

  // Like or unlike a post
  async function handleLike() {
    if (!user) return;

    try {
      if (isLiked) {
        await deleteLike(postId);
        setIsLiked(false);
        setLikes((prev) => Math.max(0, (Number(prev) || 0) - 1));
        onUnlike?.(postId);
      } else {
        await createLike(postId);
        setIsLiked(true);
        setLikes((prev) => (Number(prev) || 0) + 1);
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
        setBookmarks((prev) => Math.max(0, (Number(prev) || 0) - 1));
      } else {
        await createBookmark(postId);
        setIsSaved(true);
        setBookmarks((prev) => (Number(prev) || 0) + 1);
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
      setCommentsCount(Array.isArray(response) ? response.length : 0);
      setShowComments(true);
    } catch (err) {
      console.log(err);
    }
  }

  const authorName =
    onePost.author?.fullName || onePost.author?.username || "User";

  const initials = authorName
    .split(" ")
    .map((word) => word.charAt(0))
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div
      className="main-container"
      style={{ maxWidth: "70%" }}
      onClick={() => navigate(`/post/${postId}`)}
    >
      {/* Post header */}
      <div className="post-header">

        <Link
        to={`/profile/${onePost.author._id}`}
        className="suggested-profile-person"
        onClick={(event) => event.stopPropagation()}
      > 
        
        {onePost.author?.profileImage ? (
  <img
    src={onePost.author.profileImage}
    alt="Profile"
    className="avatar"
  />
) : (
  <div className="avatar">{initials}</div>
)} 

        <div className="post-author">
          <h4>{authorName}</h4>

          <span>
            @{onePost.author?.username}
            {" · "}
            {getPostTime(onePost.createdAt)}
          </span>
        </div>
      </Link>
      </div>

      {/* Post content */}
      <div className="post-content">
        <p>{onePost.content}</p>

        {/* Post image */}
        {onePost.image && (
          <img src={onePost.image} alt="Post" className="post-image" />
        )}
      </div>

      {/* Post actions */}
      <div className="post-actions">
        {/* Comments */}
        <button
          className="post-action"
          onClick={(event) => {
            event.stopPropagation();
            handleComments();
          }}
        >
          <FontAwesomeIcon icon={faComment} />
          <span>{commentsCount}</span>
        </button>

        {/* Likes */}
        <button
          className={`post-action ${isLiked ? "liked" : ""}`}
          onClick={(event) => {
            event.stopPropagation();
            handleLike();
          }}
          disabled={!user}
        >
          <FontAwesomeIcon icon={isLiked ? solidHeart : faHeart} />
          <span>{likes}</span>
        </button>

        {/* Bookmarks */}
        <button
          className={`post-action ${isSaved ? "saved" : ""}`}
          onClick={(event) => {
            event.stopPropagation();
            handleBookmark();
          }}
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
            comments.map((comment) => (
              <div key={comment._id} className="comment-item">
                <strong>@{comment.author?.username || "User"}</strong>
                <p>{comment.text}</p>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default ProfileLikes;
