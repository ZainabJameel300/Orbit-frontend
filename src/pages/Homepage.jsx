import "../styles/HomePage.css"
import PostCard from "../components/PostCard"
import CreatePostDialog from "../components/CreatePostDialog"
import { useState } from "react"
function Homepage() {
  const [ isDialogueOpen, setIsDialogueOpen] = useState(false)
  return (
    <main className="HomePage-main">
      <section className="HomePage-content">
        <div className="HomePage-header">
          <div>
            <h1>Home Page</h1>
            <h3>A considered collection of people and ideas.</h3>
          </div>

          <button onClick={()=>{setIsDialogueOpen(!isDialogueOpen)}} className="create-post-button">
            Create new post
          </button>

          {isDialogueOpen && (
    <CreatePostDialog onClose={() => setIsDialogueOpen(false)} />
)}
          
        </div>

        <div className="HomePage-tabs">
          <button className="tab-button active">
            For You
          </button>

          <button className="tab-button">
            Following
          </button>
        </div>

        <div className="HomePage-search">
          <input
            type="text"
            placeholder="Search people, posts, and ideas..."
          />
        </div>
        
        <PostCard></PostCard>

      </section>

      <aside className="WhoToFollow">
        <h2>Who to follow</h2>
      </aside>
    </main>
  )
}

export default Homepage
