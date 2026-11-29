import "../styles/HomePage.css"
import PostCard from "../components/PostCard"
function Homepage() {
  return (
    <main className="HomePage-main">
      <section className="HomePage-content">
        <div className="HomePage-header">
          <div>
            <h1>Home Page</h1>
            <h3>A considered collection of people and ideas.</h3>
          </div>

          <button className="create-post-button">
            Create new post
          </button>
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
