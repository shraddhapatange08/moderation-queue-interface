import React from "react";
import { PostsProvider } from "./context/PostsContext";
import PostList from "./components/PostList";
import "./styles.css";

export default function App() {
  return (
    <PostsProvider>
      <div className="app">
        <h1>Moderation Queue</h1>
        <PostList />
      </div>
    </PostsProvider>
  );
}
