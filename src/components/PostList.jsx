import React, { useState,useEffect } from "react";
import { usePosts } from "../context/PostsContext";
import PostItem from "./PostItem";
import PostModal from "./PostModal";

export default function PostList() {
  const { state, dispatch } = usePosts();
  const [activePost, setActivePost] = useState(null);

  // Inital post-list
  const visiblePosts = state.items.filter(
    (p) => state.filter === "all" || p.status === state.filter
  );
  
  // Auto-hide toast after 3 seconds
  useEffect(() => {
    if (state.ui.toast) {
      const timer = setTimeout(() => {
        dispatch({ type: "HIDE_TOAST" });
      }, 3000); 
      return () => clearTimeout(timer);
    }
  }, [state.ui.toast]);


  return (
    <div className="post-list" >
      <div className="tabs">
        {["pending", "Approved", "Rejected", "all"].map((tab) => (
          <button
            key={tab}
            className={state.filter === tab ? "active" : ""}
            onClick={() => dispatch({ type: "SET_FILTER", payload: tab })}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      <div className="batch-actions">
        <button onClick={() => { dispatch({ type: "SELECT_ALL" }) }}>
          Select All ({state.selectedIds.length})
        </button>
        <button onClick={() => { state.selectedIds?.length ? dispatch({ type: "APPROVE_BY_IDS", payload: state.selectedIds }) : () => { } }}>
          Approve Selected ({state.selectedIds.length})
        </button>
        <button onClick={() => { state.selectedIds?.length && window.confirm("Are you sure you want to reject selected posts?") ? dispatch({ type: "REJECT_BY_IDS", payload: state.selectedIds }) : () => { } }}>
          Reject Selected ({state.selectedIds.length})
        </button>
        <button onClick={() => { state.selectedIds?.length ? dispatch({ type: "CLEAR_SELECTION" }) : () => { } }}>
          Clear Selection
        </button>
        <button onClick={() => { dispatch({ type: "UNDO_LAST" }) }}>Undo</button>
      </div>

      {visiblePosts.map((post) => (
        <PostItem
          key={post.id}
          post={post}
          isSelected={state.selectedIds.includes(post.id)}
          onSelect={(id) => dispatch({ type: "TOGGLE_SELECT", payload: id })}
          onApprove={(ids) => dispatch({ type: "APPROVE_BY_IDS", payload: ids })}
          onReject={(ids) => dispatch({ type: "REJECT_BY_IDS", payload: ids })}
          onView={setActivePost}
        />
      ))}

      {activePost && (
        <PostModal post={activePost} onClose={() => setActivePost(null)} />
      )}

      {state.ui.toast && (
        <div className="toast" onClick={() => dispatch({ type: "HIDE_TOAST" })}>
          {state.ui.toast}
        </div>
      )}
    </div>
  );
}
