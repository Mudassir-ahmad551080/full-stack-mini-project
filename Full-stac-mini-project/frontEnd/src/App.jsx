import React from 'react'
import CreatePost from './components/CreatePost.jsx'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ReadPost from './components/ReadPost.jsx'

export default function App() {
  return (
    <div style={{ fontFamily: 'sans-serif', padding: 20 }}>
      <BrowserRouter>
        <Routes>
          <Route path="/create" element={<CreatePost />} />
          <Route path="/read" element={<ReadPost />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}
