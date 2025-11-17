SamTech Assist — Backend (Phill)

This is the Node.js + Express backend for the SamTech Assist sprint.
It provides API endpoints for the chatbot and stores messages in MongoDB Atlas.

Features:-

  Express server with modular route structure

  /status endpoint to check server health

  /api/chat endpoint that:

  Accepts user messages

  Generates dummy AI replies

  Saves messages to MongoDB

  Connected to MongoDB Atlas

  Nodemon for auto-reload during development

  Clean folder structure

Folder Structure
samtech-backend/
│── server.js
│── .env
│── package.json
│── /routes
│     └── chatRoutes.js
│── /controllers
│     └── chatController.js
│── /models
      └── Message.js

Run the Server

Install dependencies:

  npm install


Start dev mode:

  npm run dev


Server runs on:

  http://localhost:5000

API Endpoints
  GET /status

Checks if backend is live.

  POST /api/chat

  Body (JSON):

  {
    "message": "Hello bot"
  }


  Response:

  {
    "reply": "Hello! How can I assist you today?"
  }


  Messages are saved in MongoDB Atlas.

MongoDB Atlas

  Configured using:

  MONGO_URI=


Collection:

   samTech.messages

Developer:

Phill — Backend Developer
