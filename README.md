# PodSphere - Final Project Architecture

PodSphere is a Podcast Directory & Player Web Application built using a **Microservices Architecture**. To simulate a real-world enterprise environment, the platform is divided into three completely independent sub-systems. 

Each system uses its own unique frontend framework and its own distinct backend database. They all communicate with one another over HTTP REST APIs to share data and provide a unified experience to the end user.

---

## 🌐 1. The Public User System
**Purpose:** The main application where everyday users search for, discover, and listen to podcasts.
- **Frontend Framework:** Vue.js + Vite
- **Backend Database:** MongoDB (NoSQL Document Store)
- **Ports:** `5173` (Frontend) | `5000` (Backend API)

### How it works:
1. **API Gateway:** The Public Backend acts as the central hub. When the user loads the homepage, the backend doesn't just read from MongoDB.
2. **Cross-Communication:** It actively makes HTTP requests to the Admin System and the Editor System to gather data.
3. **Data Merging:** It takes the "Featured" episodes from the Editor System and the "Active" feeds from the Admin System, merges them together, and serves them to the Vue.js frontend to render the beautiful UI.

---

## 🛡️ 2. The Admin System
**Purpose:** An internal dashboard for system administrators to manage the ingestion of external RSS feeds.
- **Frontend Framework:** React.js + Vite
- **Backend Database:** SQLite (Relational Database via SQL.js)
- **Ports:** `5174` (Frontend) | `5001` (Backend API)

### How it works:
1. **Ingestion Management:** Admins use this dashboard to add new podcast RSS feeds to the platform. 
2. **Actionable Interface:** When an admin clicks "+ Add Feed", the React frontend sends a POST request to the Admin Backend. 
3. **Isolated State:** The backend stores this feed in a local `admin.db` file (SQLite). It also exposes a `/api/admin/feeds` endpoint so the Public System can securely query which podcasts have been approved and are active.

---

## ✏️ 3. The Editor System
**Purpose:** A curation dashboard for content editors to review episodes and flag them as "Featured" for the main homepage.
- **Frontend Framework:** Svelte + Vite
- **Backend Database:** JSON Flat-File Store
- **Ports:** `5175` (Frontend) | `5002` (Backend API)

### How it works:
1. **Content Curation:** Editors see a list of all parsed podcast episodes. They can click the "Star" icon to toggle whether an episode should be featured on the main platform.
2. **Lightweight Database:** Because this system only handles simple state toggles, it utilizes a highly performant flat-file database (`editor_db.json`) handled by Node's file system module.
3. **Seamless Sync:** Whenever a star is clicked, the JSON file updates instantly. The next time a user visits the Public User System, the Public Backend will hit the Editor API, see the new featured state, and display it to the user.

---

## 🚀 How to Run the Entire Platform

Because this is a microservices architecture, you must run all three backend node servers AND all three frontend vite servers. 

Open **six separate terminal windows** (or use a script/tool like Concurrently) and execute the following:

**Public System:**
1. `cd public/server` -> `node index.js` (Runs Backend on 5000)
2. `cd public` -> `npm run dev` (Runs Frontend on 5173)

**Admin System:**
3. `cd admin/server` -> `node index.js` (Runs Backend on 5001)
4. `cd admin` -> `npm run dev` (Runs Frontend on 5174)

**Editor System:**
5. `cd editor/server` -> `node index.js` (Runs Backend on 5002)
6. `cd editor` -> `npm run dev` (Runs Frontend on 5175)

You can now visit:
- **http://localhost:5173** to view the Public Platform.
- **http://localhost:5174** to view the Admin Dashboard.
- **http://localhost:5175** to view the Editor Curation tool.
