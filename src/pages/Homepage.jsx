import "../styles/HomePage.css";
import PostCard from "../components/PostCard";
import CreatePostDialog from "../components/CreatePostDialog";
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { getAllProfiles } from "../services/postService";
import { getFollowingCount } from "../services/profileService";
import { follow, unfollow } from "../services/profileService";

function Homepage() {
  const { user } = useAuth();

  const [profile, setProfile] = useState([]);
  const [isDialogueOpen, setIsDialogueOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("all");

  async function loadProfiles() {
    if (!user) return;

    const userId = user._id;

    const response = await getAllProfiles();
    const following = await getFollowingCount(userId);

    const followingIds = following.map(
      (account) => account.following._id
    );

    const filteredProfiles = response.filter(
      (account) =>
        account._id !== userId &&
        !followingIds.includes(account._id)
    );

    const randomProfiles = [];

    while (randomProfiles.length < 3 && filteredProfiles.length > 0) {
      const randomIndex = Math.floor(
        Math.random() * filteredProfiles.length
      );

      randomProfiles.push(filteredProfiles[randomIndex]);
      filteredProfiles.splice(randomIndex, 1);
    }

    setProfile(randomProfiles);
  }

  useEffect(() => {
    loadProfiles();
  }, [user]);
  return (
    <main className="HomePage-main">
      <section className="HomePage-content">
        <div className="HomePage-header">
          <div>
            <h1>Home Page</h1>
            <h3>A considered collection of people and ideas.</h3>
          </div>

          <button
            onClick={() => {
              setIsDialogueOpen(!isDialogueOpen);
            }}
            className="create-post-button"
          >
            Create new post
          </button>

          {isDialogueOpen && (
            <CreatePostDialog onClose={() => setIsDialogueOpen(false)} />
          )}
        </div>

        <div className="HomePage-tabs">
          <button
            className={`tab-button ${activeTab === "all" ? "active" : ""}`}
            onClick={() => setActiveTab("all")
            }
          >
            All Posts
          </button>

          <button
            className={`tab-button ${activeTab === "for-you" ? "active" : ""}`}
            onClick={() => setActiveTab("for-you")}
            disabled={!user}
          >
            For You
          </button>

          <button
            className={`tab-button ${activeTab === "following" ? "active" : ""}`}
            onClick={() => setActiveTab("following")}
            disabled={!user}
          >
            Following
          </button>
        </div>
        <div className="HomePage-search">
          <input type="text" placeholder="Search people, posts, and ideas..." />
        </div>

        <PostCard type={activeTab}></PostCard>
      </section>

      {user && (
  <div className="WhoToFollow">
    <h2>Who to follow</h2>

    {profile.map((account) => (
      <div className="suggested-profile" key={account._id}>
        <img
          src={account.profileImage}
          alt={account.username}
        />

        <div>
          <h4>{account.fullName}</h4>
          <p>@{account.username}</p>
        </div>

        <button>Follow</button>
      </div>
    ))}
  </div>
)}
    </main>
  );
}

export default Homepage;
