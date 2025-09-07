import React, { createContext, useReducer, useContext } from "react";

// helper function to make sample posts
function createPosts(count) {
  const reasons = ["Spam", "Harassment", "Misinformation", "Offensive"];
  const posts = [];

  for (let i = 1; i <= count; i++) {
    posts.push({
      id: `post #${i}`,
      title: `Sample Post #${i}`,
      content: `This is the content of sample post #${i}.`,
      author: { username: `user${i}` },
      reportedReason: reasons[i % reasons.length], // rotate reasons
      reportedAt: new Date(Date.now() - i * 60 * 60 * 1000).toISOString(), // stagger timestamps
      status: "pending",
      reportCount: Math.floor(Math.random() * 6), // random 0–5
    });
  }

  return posts;
}

const initialPosts = createPosts(10);


// 
//   {
//     id: "post_001",
//     title: "Spam link",
//     content: "Check this site: http://spam.example.com",
//     author: { username: "alice" },
//     reportedReason: "Spam",
//     reportedAt: "2025-06-27T10:30:00Z",
//     status: "pending",
//     reportCount: 3,
//   },
//   {
//     id: "post_002",
//     title: "Offensive comment",
//     content: "This contains offensive language.",
//     author: { username: "bob" },
//     reportedReason: "Harassment",
//     reportedAt: "2025-07-01T08:15:00Z",
//     status: "pending",
//     reportCount: 5,
//   },
// ];

const initialState = {
  items: initialPosts,
  selectedIds: [],
  filter: "all",
  lastAction: null,
  ui: {  toast: null }
};

function postsReducer(state, action) {
  switch (action.type) {
    case "SET_FILTER":
      return { ...state, filter: action.payload };
    case "TOGGLE_SELECT": {
      const id = action.payload;
      return {
        ...state,
        selectedIds: state.selectedIds.includes(id)
          ? state.selectedIds.filter((x) => x !== id)
          : [...state.selectedIds, id],
      };
    }
    case "SELECT_ALL": {
      const visibleIds = state.items
    .filter((p) =>  p.status == "pending")
    .map((p) => p.id);

  return {
    ...state,
    selectedIds: visibleIds
  };
    }
    case "CLEAR_SELECTION":
      return { ...state, selectedIds: [] };
    case "APPROVE_BY_IDS": {
      const ids = action.payload;
      const snapshot = state.items.map((p) => ({ id: p.id, status: p.status }));
      const updated = state.items.map((p) =>
        ids.includes(p.id) ? { ...p, status: "Approved" } : p
      );
      return {
        ...state,
        selectedIds:[],
        items: updated,
        lastAction: { type: "approve", ids, previous: snapshot },
        ui: { ...state.ui, toast: "Approved successfully" },
      };
    }
    case "REJECT_BY_IDS": {
      const ids = action.payload;
      const snapshot = state.items.map((p) => ({ id: p.id, status: p.status }));
      const updated = state.items.map((p) =>
        ids.includes(p.id) ? { ...p, status: "Rejected" } : p
      );
      return {
        ...state,
        selectedIds:[],
        items: updated,
        lastAction: { type: "reject", ids, previous: snapshot },
        ui: { ...state.ui, toast: "Rejected successfully" },
      };
    }
    case "UNDO_LAST": {
      if (!state.lastAction) return state;
      const prevStatuses = Object.fromEntries(
        state.lastAction.previous.map((p) => [p.id, p.status])
      );
      const restored = state.items.map((p) =>
        prevStatuses[p.id] ? { ...p, status: prevStatuses[p.id] } : p
      );
      return { ...state,selectedIds:[], items: restored, lastAction: null, ui: { ...state.ui, toast: "Action undone" } };
    }
    case "HIDE_TOAST":
      return { ...state, ui: { ...state.ui, toast: null } };
    default:
      return state;
  }
}

const PostsContext = createContext();

export function PostsProvider({ children }) {
  const [state, dispatch] = useReducer(postsReducer, initialState);
  return (
    <PostsContext.Provider value={{ state, dispatch }}>
      {children}
    </PostsContext.Provider>
  );
}

export function usePosts() {
  return useContext(PostsContext);
}
