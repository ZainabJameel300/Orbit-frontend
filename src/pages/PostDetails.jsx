import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faComment,
  faHeart,
  faBookmark,
} from "@fortawesome/free-regular-svg-icons";
import { faTrash } from "@fortawesome/free-solid-svg-icons";
import {
  faHeart as solidHeart,
  faBookmark as solidBookmark,
} from "@fortawesome/free-solid-svg-icons";
import { getPostById } from "../services/postService";
import {
  createComment,
  getPostComments,
  deleteComment,
} from "../services/commentService";
import { getPostLikes, createLike, deleteLike } from "../services/likeService";
import {
  getUserBookmarks,
  createBookmark,
  deleteBookmark,
} from "../services/bookmarkService";

import { useAuth } from "../context/AuthContext";
import "../styles/PostDetails.css";

// Function to format the post date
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

function PostDetails() {
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);

  const [likes, setLikes] = useState(0);
  const [bookmarks, setBookmarks] = useState(0);

  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const [formData, setFormData] = useState({
    text: "",
  });

  const navigate = useNavigate();

  const { postId } = useParams();
  const { user } = useAuth();

  const userId = user?._id || user?.id;

  // Load post, comments, likes and bookmarks
  async function loadPost() {
    try {
      const response = await getPostById(postId);
      setPost(response);

      const commentsResponse = await getPostComments(postId);
      setComments(commentsResponse);

      const likesResponse = await getPostLikes(postId);

      setLikes(likesResponse.length);

      setIsLiked(
        likesResponse.some(
          (like) => String(like.user?._id || like.user) === String(userId),
        ),
      );

      const bookmarksResponse = await getUserBookmarks();

      setBookmarks(
        bookmarksResponse.filter(
          (bookmark) => String(bookmark.post?._id) === String(postId),
        ).length,
      );

      setIsSaved(
        bookmarksResponse.some(
          (bookmark) => String(bookmark.post?._id) === String(postId),
        ),
      );
    } catch (err) {
      console.log(err);
    }
  }

  useEffect(() => {
    if (userId) {
      loadPost();
    }
  }, [postId, userId]);

  function handleChange(event) {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      await createComment(formData, postId);

      setFormData({
        text: "",
      });

      const commentsResponse = await getPostComments(postId);
      setComments(commentsResponse);
    } catch (err) {
      console.log(err);
    }
  }

  async function handleDeleteComment(commentId) {
    try {
      await deleteComment(commentId);

      const commentsResponse = await getPostComments(postId);
      setComments(commentsResponse);
    } catch (err) {
      console.log(err);
    }
  }

  async function handleLike() {
    if (!user) return;

    try {
      if (isLiked) {
        await deleteLike(postId);
        setIsLiked(false);
        setLikes((prev) => prev - 1);
      } else {
        await createLike(postId);
        setIsLiked(true);
        setLikes((prev) => prev + 1);
      }
    } catch (err) {
      console.log(err);
    }
  }

  async function handleBookmark() {
    if (!user) return;

    try {
      if (isSaved) {
        await deleteBookmark(postId);
        setIsSaved(false);
        setBookmarks((prev) => prev - 1);
      } else {
        await createBookmark(postId);
        setIsSaved(true);
        setBookmarks((prev) => prev + 1);
      }
    } catch (err) {
      console.log(err);
    }
  }

  // Show loading message while post is being fetched
  if (!post) {
    return <p className="post-loading">Loading post...</p>;
  }

  const authorName = post.author?.fullName || post.author?.username || "User";

  const initials = authorName
    .split(" ")
    .map((word) => word.charAt(0))
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="post-details-page">
        
        <button className="go-back-button" onClick={() => navigate("/")}>
  <FontAwesomeIcon icon={faArrowLeft} />
  Posts
</button>
      <div className="post-details-container">
        {/* Post card */}

        <div className="details-post-header">
          {post.author?.profileImage ? (
            <img
              src={post.author.profileImage}
              alt="Profile"
              className="details-avatar"
            />
          ) : (
            <div className="details-avatar details-avatar-initials">
              {initials}
            </div>
          )}

          <div className="details-post-author">
            <h3>{authorName}</h3>

            <span>
              @{post.author?.username}
              {" · "}
              {getPostTime(post.createdAt)}
            </span>
          </div>
        </div>

        <div className="details-post-content">
          <p>{post.content}</p>

          {post.image && (
            <img src={post.image} alt="Post" className="details-post-image" />
          )}
        </div>

        {/* Post actions */}
        <div className="post-actions">
          {/* Comments */}
          <div className="post-action">
            <FontAwesomeIcon icon={faComment} />
            <span>{comments.length}</span>
          </div>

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

        {/* Comments */}
        <div className="details-comments">
          <h2>Comments ({comments.length})</h2>

          {comments.length === 0 ? (
            <p className="no-comments">
              No comments yet. Be the first to comment!
            </p>
          ) : (
            comments.map((oneComment) => (
              <div key={oneComment._id} className="details-comment">
                <div className="comment-header">
                  <div className="comment-author">
                    {oneComment.author?.profileImage ? (
                      <img
                        src={oneComment.author.profileImage}
                        alt="Profile"
                        className="comment-avatar"
                      />
                    ) : (
                      <div className="comment-avatar comment-avatar-initials">
                        {(
                          oneComment.author?.fullName ||
                          oneComment.author?.username ||
                          "U"
                        )
                          .charAt(0)
                          .toUpperCase()}
                      </div>
                    )}

                    <div>
                      <strong>
                        {oneComment.author?.fullName ||
                          oneComment.author?.username ||
                          "User"}
                      </strong>

                      <span>@{oneComment.author?.username}</span>
                    </div>
                  </div>
                  {String(userId) === String(oneComment.author?._id) && (
                    <button
                      className="delete-comment-button"
                      onClick={() => handleDeleteComment(oneComment._id)}
                    >
                      <FontAwesomeIcon icon={faTrash} />
                    </button>
                  )}
                </div>

                <p>{oneComment.text}</p>
              </div>
            ))
          )}
        </div>

        {/* Add comment */}
        <form className="create-comment-form" onSubmit={handleSubmit}>
          <label htmlFor="text">Add a comment</label>

          <textarea
            id="text"
            name="text"
            placeholder="Write your comment..."
            value={formData.text}
            onChange={handleChange}
            required
          />

          <button type="submit">Post Comment</button>
        </form>
      </div>
    </div>
  );
}

export default PostDetails;
