# 🛡️ Moderation Queue Interface

A React application that allows moderators to review reported posts, approve/reject them, and manage multiple posts efficiently.  
Built with **React 18 + Context API + useReducer + Vite**.  

---

## 🚀 Features

### ✅ Required
- **Post List View** – clean list showing title, author, reason, timestamp.  
- **Individual Actions** – approve / reject buttons for each post.  
- **Content Preview Modal** – view full post details.  
- **Batch Operations** – select multiple posts and approve/reject them.  
- **State Management** – global state handled with Context + useReducer.  

### 🎁 Bonus / Nice-to-Have
- **Status Filtering** – tabs for Pending / Approved / Rejected / All.  
- **Undo Functionality** – revert last approve/reject action.  
- **Confirmation Dialog** – prevents accidental rejects.  
- **Toast Notifications** – success/error feedback, auto-hide after 3s.  

---

## 📂 Project Structure

```
src/
  context/
    PostsContext.jsx   # Global state with useReducer
  components/
    PostList.jsx       # Main list view with pagination
    PostItem.jsx       # Individual post row
    PostModal.jsx      # Full content preview modal
  App.jsx              # Root component
  index.jsx            # Entry point
  styles.css           # Basic styling (Flexbox)
index.html
vite.config.js
package.json
```

---

## 🛠️ Tech Stack

- **React 18.2** – UI framework  
- **Context API + useReducer** – state management  
- **Vite 5** – build tool & dev server  
- **Plain CSS with Flexbox** – simple, readable styling  

---

## 📦 Setup Instructions

### 1. Install dependencies
```bash
npm install
```

### 2. Run the app (dev mode)
```bash
npm run dev
```

App will be available at: [http://localhost:3000](http://localhost:3000)

### 3. Build for production
```bash
npm run build
npm run preview
```

---

## 🧪 Sample Data

- The app generates **10 mock posts dynamically** with:  
  - Different usernames (`user1`…`user10`)  
  - Rotating reasons (`Spam`, `Harassment`, `Misinformation`, `Offensive`)  
  - Staggered timestamps  
  - Random report counts  

---


