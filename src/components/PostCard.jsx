import {useState, useEffect} from "react"
import {Link} from "react-router"
import { getAllPosts } from "../services/postService"

function PostCard() {
    const [posts,setPosts] = useState([])

    async function loadPosts(){
        const respone = await getAllPosts()
        setHoots(respone)
    }
    useEffect(()=>{
        loadPosts()
    },[])
  return (
    <div className='main-container'>
        
    </div>
  )
}

export default PostCard