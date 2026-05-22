# Noor Scents - MERN Mini App

This project is a simple full-stack MERN mini app made for the assignment requirements.  
Theme: a small perfume brand where the user can view, add, and delete perfume products.

## Assignment Requirements Covered

- Simple topic selected: perfume brand app
- Express + MongoDB backend
- 3 API routes included:
  - `GET /api/perfumes`
  - `POST /api/perfumes`
  - `DELETE /api/perfumes/:id`
- React frontend includes:
  - list view to fetch and display perfumes
  - form to add a perfume
  - delete button on each perfume card
- Uses `fetch` in React to call backend API
- Loading and error states handled in UI
- Frontend runs on port `3000`
- Backend runs on port `5000`

## Folder Structure

```text
Assign_MERN_MINI/
  backend/
  frontend/
```

## Atlas Connection In VS Code

1. In MongoDB Atlas open your cluster and click `Connect`
2. Choose `Drivers`
3. Select `Node.js`
4. Copy the connection string
5. Open `backend/.env`
6. Replace `MONGODB_URI` with your Atlas URI
7. Replace `<username>` and `<password>` in the URI with your Atlas database user details

Example format:

```text
MONGODB_URI=mongodb+srv://your_username:your_password@mycluster.xxxxx.mongodb.net/perfume-mini-app?retryWrites=true&w=majority&appName=MyCluster
```

Important Atlas checks:

- In `Database Access`, create a database user if not already created
- In `Network Access`, add your current IP address
- If Atlas blocks connection, allow your IP before running backend

## Backend Setup

1. Open terminal in `backend`
2. Install packages:

```bash
npm install
```

3. Create a `.env` file by copying `.env.example`
4. Paste your Atlas connection string in `.env`
5. Start the backend:

```bash
npm run dev
```

Backend URL:

```text
http://localhost:5000
```

## Frontend Setup

1. Open terminal in `frontend`
2. Install packages:

```bash
npm install
```

3. Start the frontend:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:3000
```

## Add Sample Data To Atlas

If you want starter perfume data in Atlas, run this inside `backend`:

```bash
npm run seed
```

This will create 3 sample perfumes in your database.

## MongoDB URI Example

```text
mongodb+srv://your_username:your_password@mycluster.xxxxx.mongodb.net/perfume-mini-app?retryWrites=true&w=majority&appName=MyCluster
```
