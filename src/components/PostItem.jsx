import React from "react";

export default function PostItem({ post, isSelected, onSelect, onApprove, onReject, onView }) {
  
  return (
    <div className="post-item">
      <input
        type="checkbox"
        checked={isSelected}
        onChange={() => onSelect(post.id)}
        disabled={post.status !== "pending"}
      />
      <div className="post-info">
        <button className="title-btn" onClick={() => onView(post)}>
          {post.title}
        </button>
        <span>{post.author.username} | {post.reportedReason} | {new Date(post.reportedAt).toLocaleString()}</span>
      </div>
      <div className="post-actions">
        {post?.status == "Rejected"? <></> : 
         <button disabled={post.status !== "pending"} onClick={() => onApprove([post.id])}>
          {post.status == "Approved" ? post.status : "Approve"}
        </button> }
        {post?.status == "Approved"? <></> : 
        <button disabled={post.status !== "pending"} onClick={() => {
          if (window.confirm("Are you sure you want to reject this post?")) {
            onReject([post.id])
          }
         }}>
        {post.status == "Rejected" ? post.status : "Reject"}
        </button>}
      </div>
    </div>
  );
}
