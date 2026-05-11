import React, { useState , useEffect } from 'react'
import axios from 'axios'

export const Feed = () => {

    const [posts, setPosts] = useState([
        {
            _id: "1",
            image: "https://plus.unsplash.com/premium_photo-1675827055694-010aef2cf08f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fG5hdHVyZXxlbnwwfHwwfHx8MA%3D%3D",
            caption: "Beautiful scenery"
        }
    ])

    useEffect(()=>{
    
        axios.get("http://localhost:3000/posts")
        .then((res) => {
            
            setPosts(res.data.posts)
        })
    } , [])


    return (

        <section className='feed-section'>

            {
                posts.length > 0 ? (

                    posts.map((post) => (
                        
                        <div key={post._id} className='post-card'>

                            <img src={post.image} alt={post.caption} />

                            <p>{post.caption}</p>

                        </div>

                    ))

                ) : (

                    <h1>No posts available</h1>

                )
            }

        </section>
    )
}

export default Feed