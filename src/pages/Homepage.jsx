import "../styles/HomePage.css";
import PostCard from "../components/PostCard";
import CreatePostDialog from "../components/CreatePostDialog";
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { getAllProfiles } from "../services/postService";
import { getFollowingCount } from "../services/profileService";
import { getAllPosts, getForYouPosts, getFollowingsPosts } from "../services/postService";
import SuggestedProfile from "../components/SuggestedProfile";


function Homepage() {
  const { user } = useAuth();
  const [profile, setProfile] = useState([]);
  const [isDialogueOpen, setIsDialogueOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("all");

  async function loadProfiles() {
    if (!user) return;

    const userId = user._id;

    
    const response = await getAllProfiles();
    const following = await getFollowingCount(userId);

    //this exctarcts the user ids of the people the logged in user follows
    const followingIds = following.map(
      (account) => account.following._id
    );
    
    //then we create a const that saved the filtered profiles (removing the user's account and accounts he already follows)
    const filteredProfiles = response.filter(
      (account) =>
        account._id !== userId &&
        !followingIds.includes(account._id)
    );

    const randomProfiles = [];

    while (randomProfiles.length < 5 && filteredProfiles.length > 0) {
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

  function handleSearch(event) {
    event.preventDefault();
    setSearch(event.target.content.value);
}

  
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
         
        <form onSubmit={handleSearch}>
        <div className="HomePage-search">
        <input
            type="text"
            name="content"
            placeholder="Search posts"
        />
        </div>
        </form>

        <PostCard type={activeTab} search={search}></PostCard>
      </section>

{/* if there's no user then do not show the who to follow posts  */}
{user && (
  <div className="WhoToFollow">
    <h2>Who to follow</h2>

    {profile.map((account) => (
      <SuggestedProfile
        key={`${user._id}-${account._id}`}
        account={account}
      />
    ))}

    {profile.length === 0 && (
      <p className="no-suggestions">
        No suggested accounts at the moment.
      </p>
    )}
  </div>
)}
    </main>
  );
}

export default Homepage;
