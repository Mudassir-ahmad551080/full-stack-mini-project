import React, { useState } from 'react'
import axios from 'axios'

const CreatePost = () => {
  const [loading, setLoading] = useState(false)

  const styles = {
    container: {
      maxWidth: 520,
      margin: '32px auto',
      padding: 20,
      border: '1px solid #e6e6e6',
      borderRadius: 8,
      boxShadow: '0 1px 6px rgba(0,0,0,0.06)',
      background: '#ffffff',
      fontFamily: 'Segoe UI, Roboto, Arial, sans-serif'
    },
    title: {
      margin: 0,
      marginBottom: 16,
      fontSize: 22,
      color: '#222'
    },
    form: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    },
    fileInput: {
      padding: 8,
      borderRadius: 6,
      border: '1px dashed #ccd',
      background: '#fafafa'
    },
    textInput: {
      padding: '10px 12px',
      fontSize: 14,
      borderRadius: 6,
      border: '1px solid #ddd',
      outline: 'none'
    },
    button: {
      padding: '10px 14px',
      fontSize: 14,
      borderRadius: 6,
      border: 'none',
      background: loading ? '#6c757d' : '#007bff',
      color: '#fff',
      cursor: loading ? 'not-allowed' : 'pointer',
      opacity: loading ? 0.8 : 1
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const formData = new FormData(e.target)

      const res = await axios.post(
        'http://localhost:3000/create-post',
        formData
      )

      alert(res.data.message)
      e.target.reset()
    } catch (err) {
      console.error('Error creating post:', err)
      alert('Failed to create post. Please try again.')
    } finally {
      setLoading(false) // loader stops here
    }
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Create Post</h1>
      <form style={styles.form} onSubmit={handleSubmit}>
        <input
          style={styles.fileInput}
          type="file"
          accept="image/*"
          name="image"
          required
        />
        <input
          style={styles.textInput}
          type="text"
          placeholder="Title"
          name="caption"
          required
        />
        <button style={styles.button} type="submit" disabled={loading}>
          {loading ? 'Creating...' : 'Create Post'}
        </button>
      </form>
    </div>
  )
}

export default CreatePost
