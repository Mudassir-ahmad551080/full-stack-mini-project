import React, { useEffect } from 'react'
import axios from 'axios'
const ReadPost = () => {
  const [posts, setPosts] = React.useState([
    {
      _id: '12345',
      image: 'https://i.pinimg.com/736x/5f/b7/bc/5fb7bca24d74dafe6a5f8fb724bc5730.jpg',
      caption: 'A beautiful sunset over the mountains.'
    }
  ]);


  useEffect(() => {
    axios.get('http://localhost:3000/posts')
      .then(res => setPosts(res.data))
      .catch(err => console.error('Error fetching posts:', err));
  } , [])



  return (
    <div style={{display:'flex', flexDirection: 'column', gap: 12, maxWidth: 600, margin: '32px auto', fontFamily: 'Segoe UI, Roboto, Arial, sans-serif'}}>
      {posts.map((p) => (
        <article key={p._id} style={{ border: '1px solid #ddd', padding: 12, marginBottom: 12 }}>
          <img src={p.image} alt={p.caption} style={{ maxWidth: '20%', height: 'auto' }} />
          <p>{p.caption}</p>
        </article>
      ))}
    </div>
  )
}

export default ReadPost