import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Feed() {
  const [posts, setPosts] = useState([]);
  const [caption, setCaption] = useState('');
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState('');
  const [commentText, setCommentText] = useState({});
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const loggedInUser = localStorage.getItem('username');

  const mockShorts = [
    { id: 1, title: "🔥 Building MERN Architecture Blueprint", tag: "@stack_dev" },
    { id: 2, title: "⚡ React Virtual DOM Tuning Optimization", tag: "@vbit_ai" },
    { id: 3, title: "💡 Why Docker Node Clusters are fast?", tag: "@cloud_mesh" }
  ];

  const fetchFeed = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/posts', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      if (res.ok) setPosts(data);
      else navigate('/login');
    } catch { console.error('Feed error stream faulted'); }
  };

  useEffect(() => { if (!token) navigate('/login'); else fetchFeed(); }, [token]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) { setImage(file); setPreview(URL.createObjectURL(file)); }
  };

  const handleCreatePost = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('caption', caption);
    if (image) formData.append('image', image);

    try {
      const res = await fetch('http://localhost:5000/api/posts', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` },
        body: formData
      });
      if (res.ok) { setCaption(''); setImage(null); setPreview(''); fetchFeed(); }
    } catch { alert('Transmission failure'); }
  };

  const handleLike = async (id) => {
    try {
      const res = await fetch(`http://localhost:5000/api/posts/${id}/like`, {
        method: 'PUT',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) fetchFeed();
    } catch { console.error('Like network error'); }
  };

  const handleCommentSubmit = async (e, postId) => {
    e.preventDefault();
    if (!commentText[postId]?.trim()) return;

    try {
      const res = await fetch(`http://localhost:5000/api/posts/${postId}/comment`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ text: commentText[postId] })
      });
      if (res.ok) { setCommentText({ ...commentText, [postId]: '' }); fetchFeed(); }
    } catch { console.error('Comment system execution fault'); }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  const triggerUtilAlert = (type) => {
    alert(`${type} framework telemetry online.`);
  };

  return (
    <div className="main-workspace-layout">
      
      {/* ─── LEFT PANEL SIDEBAR ─── */}
      <div className="left-dummy-sidebar">
        <div className="sidebar-logo">Cyber<span style={{ color: '#ff007f' }}>Feed</span>.</div>
        <div className="sidebar-mock-item active">🏠 <span>Home</span></div>
        <div className="sidebar-mock-item" onClick={() => triggerUtilAlert('Search Model')}>🔍 <span>Search</span></div>
        <div className="sidebar-mock-item" onClick={() => triggerUtilAlert('Explore Channel')}>🧭 <span>Explore</span></div>
        <div className="sidebar-mock-item" onClick={() => triggerUtilAlert('Inbox Console')}>✉️ <span>Messages</span></div>
        <div className="sidebar-mock-item" onClick={() => triggerUtilAlert('Telemetry Hub')}>🔔 <span>Notifications</span></div>
        <div className="sidebar-mock-item" onClick={() => triggerUtilAlert('Control Node Panel')}>⚙️ <span>Settings</span></div>
        
        <div style={{ padding: '12px', fontSize: '13px', color: '#00f2fe', fontWeight: '600' }}>🌐 @{loggedInUser}</div>
        <button onClick={handleLogout} className="btn-logout-sidebar">Log Out</button>
      </div>

      {/* ─── CENTER PANEL: ONE-BY-ONE SHORTS-STYLE SNAP FEED CONTAINER ─── */}
      <div className="feed-center-container">
        
        {/* Creator Snap Slot Block */}
        <div className="post-creator-container-box">
          <div className="post-creator-card">
            <textarea placeholder="Write a caption transmission node..." value={caption} onChange={e => setCaption(e.target.value)} required />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <input type="file" accept="image/*" onChange={handleImageChange} style={{ fontSize: '12px', color: '#a8a8a8' }} />
              <button type="submit" onClick={handleCreatePost} className="btn-cyber" style={{ padding: '6px 14px', fontSize: '12px' }}>Broadcast</button>
            </div>
            {preview && <img src={preview} alt="Broadcast preview" style={{ width: '100%', borderRadius: '8px', marginTop: '12px', maxHeight: '180px', objectFit: 'cover' }} />}
            <p style={{ fontSize: '11px', color: '#6b7280', textAlign: 'center', marginTop: '15px', margin: '15px 0 0 0' }}>[ 👇 Scroll Down to view Cinematic Posts Feed ]</p>
          </div>
        </div>

        {/* Dynamic Snap Post Slots */}
        {posts.map(post => (
          <div key={post._id} className="post-scroll-wrapper">
            <div className="post-card">
              <div className="post-header">
                <div className="post-user-avatar"></div>
                <span>@{post.username}</span>
              </div>

              {post.imageUrl && (
                <div className="post-image-container">
                  <img src={post.imageUrl} alt="Stream infrastructure segment" className="post-image" />
                </div>
              )}
              
              <div className="instagram-action-bar">
                <div className="action-left-group">
                  <button onClick={() => handleLike(post._id)} className="insta-icon-btn" style={{ color: post.likes?.length > 0 ? '#ff007f' : '#fff' }}>
                    {post.likes?.length > 0 ? '❤️' : '🤍'}
                  </button>
                  <button onClick={() => triggerUtilAlert('Feed Comment Input Focus')} className="insta-icon-btn">💬</button>
                  <button onClick={() => triggerUtilAlert('Direct Link Transfer Wire')} className="insta-icon-btn">✈️</button>
                </div>
                <button onClick={() => triggerUtilAlert('Bookmark Collection Cluster')} className="insta-icon-btn">🔖</button>
              </div>

              <p className="post-likes-count">{post.likes ? post.likes.length : 0} likes</p>
              
              <div className="post-caption-box">
                <span style={{ fontWeight: '600', marginRight: '8px' }}>@{post.username}</span>
                {post.caption}
              </div>

              <div className="comment-section">
                {post.comments && post.comments.map((c, i) => (
                  <div key={i} className="comment-row">
                    <span style={{ fontWeight: '600', marginRight: '6px' }}>@{c.username}</span>
                    <span style={{ color: '#dbdbdb' }}>{c.text}</span>
                  </div>
                ))}
              </div>
              
              <form onSubmit={(e) => handleCommentSubmit(e, post._id)} className="comment-input-form">
                <input 
                  type="text" 
                  placeholder="Add a comment stream feedback..." 
                  value={commentText[post._id] || ''} 
                  onChange={e => setCommentText({ ...commentText, [post._id]: e.target.value })}
                />
                <button type="submit" style={{ background: 'none', border: 'none', color: '#00f2fe', fontWeight: '600', cursor: 'pointer', fontSize: '13px' }}>Post</button>
              </form>
            </div>
          </div>
        ))}
      </div>

      {/* ─── RIGHT PANEL SIDEBAR ─── */}
      <div className="shorts-right-panel">
        <h4 style={{ margin: '0 0 16px 4px', fontSize: '14px', color: '#a8a8a8' }}>Suggested Reels</h4>
        <div className="shorts-vertical-scroller">
          {mockShorts.map(reel => (
            <div key={reel.id} className="reel-video-card">
              <div className="reel-video-placeholder">
                <span style={{ fontSize: '32px', marginBottom: '8px' }}>🎬</span>
                <b style={{ color: '#fff', fontSize: '14px', padding: '0 20px', textAlign: 'center', lineHeight: '1.4' }}>{reel.title}</b>
                <span style={{ color: '#00f2fe', marginTop: '6px', fontSize: '12px' }}>{reel.tag}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

export default Feed;