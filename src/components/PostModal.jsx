import React from "react";

export default function PostModal({ post, onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h3>{post.title}</h3>
        <p><b>User:</b> {post.author.username}</p>
        <p><b>Reason:</b> {post.reportedReason}</p>
        <p><b>Reported At:</b> {new Date(post.reportedAt).toLocaleString()}</p>
        <p><b>Content:</b> {post.content}</p>
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}
