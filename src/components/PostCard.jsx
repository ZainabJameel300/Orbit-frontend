import {useState, useEffect} from "react"
import {Link} from "react-router"
import { getAllPosts } from "../services/postService"
import { createBookmark , deleteBookmark } from "../services/bookmarkService";
import { createLike, deleteLike } from "../services/likeService";
import { useAuth } from "../context/AuthContext";
import "../styles/PostCard.css"

function PostCard() {
    const { user } = useAuth();
    const [posts,setPosts] = useState([])

    async function loadPosts(){
        const respone = await getAllPosts()
        setPosts(respone)
    }
    useEffect(()=>{
        loadPosts()
    },[])
  return (
    <div>
        {posts.map((onePost)=> 
        <div key={onePost._id}>
        <div className='main-container'>
        <span className="sidebar-avatar" aria-hidden="true">
            {onePost.author.username?.charAt(0).toUpperCase() || "O"}
          </span>
    </div>
        </div>)}
    </div>
  )
}

export default PostCard