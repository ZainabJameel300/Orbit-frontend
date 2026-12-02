import { useState } from "react";
import { Link } from "react-router";
import { follow, unfollow } from "../services/profileService";
import "../styles/SuggestedProfiles.css"

function SuggestedProfile({ account }) {
  const [isFollowed, setIsFollowed] = useState(false);
  const [error, setError] = useState("");
  const initials = account.fullName
    .split(" ")
    .map((word) => word.charAt(0))
    .slice(0, 2)
    .join("")
    .toUpperCase();

  async function handleFollow() {
    try {
      if (isFollowed) {
        await unfollow(account._id);
      } else {
        await follow(account._id);
      }

      setIsFollowed(!isFollowed);
      setError("");
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to update follow status"
      );
    }
  }

  return (
    <div className="suggested-profile">
      <Link
        to={`/profile/${account._id}`}
        className="suggested-profile-person"
      > 
     {account.profileImage ? (
  <img
    src={account.profileImage}
    alt={account.fullName}
    className="suggested-avatar"
  />
) : (
  <div className="suggested-avatar">
    {initials}
  </div>
)}


        <div className="suggested-profile-info">
          <h4>{account.fullName}</h4>
          <p>@{account.username}</p>
        </div>
      </Link>

      <button
        className={isFollowed ? "following-button" : "follow-button"}
        onClick={handleFollow}
      >
        {isFollowed ? "Unfollow" : "Follow"}
      </button>

      {error && <p role="alert">{error}</p>}
    </div>
  );
}

export default SuggestedProfile;