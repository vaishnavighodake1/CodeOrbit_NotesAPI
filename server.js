
const express = require("express");

const app = express();
const PORT = 3000;

// Middleware to read JSON data from requests
app.use(express.json());

// Temporary in-memory storage for notes
let notes = [];
let nextId = 1;

// Welcome route to check the API
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to Notes Manager REST API",
    endpoints: {
      getAllNotes: "GET /api/notes",
      getNote: "GET /api/notes/:id",
      createNote: "POST /api/notes",
      updateNote: "PUT /api/notes/:id",
      deleteNote: "DELETE /api/notes/:id"
    }
  });
});

// GET: Retrieve all notes
app.get("/api/notes", (req, res) => {
  res.json({
    success: true,
    count: notes.length,
    data: notes
  });
});

// GET: Retrieve one note by ID
app.get("/api/notes/:id", (req, res) => {
  const id = Number(req.params.id);
  const note = notes.find(item => item.id === id);

  if (!note) {
    return res.status(404).json({
      success: false,
      message: "Note not found"
    });
  }

  res.json({ success: true, data: note });
});

// POST: Create a new note
app.post("/api/notes", (req, res) => {
  const { title, content } = req.body;

  if (
    typeof title !== "string" ||
    !title.trim() ||
    typeof content !== "string" ||
    !content.trim()
  ) {
    return res.status(400).json({
      success: false,
      message: "Title and content are required"
    });
  }

  const newNote = {
    id: nextId++,
    title: title.trim(),
    content: content.trim(),
    createdAt: new Date().toISOString()
  };

  notes.push(newNote);

  res.status(201).json({
    success: true,
    message: "Note created successfully",
    data: newNote
  });
});

// PUT: Update an existing note
app.put("/api/notes/:id", (req, res) => {
  const id = Number(req.params.id);
  const note = notes.find(item => item.id === id);

  if (!note) {
    return res.status(404).json({
      success: false,
      message: "Note not found"
    });
  }

  const { title, content } = req.body;

  if (
    typeof title !== "string" ||
    !title.trim() ||
    typeof content !== "string" ||
    !content.trim()
  ) {
    return res.status(400).json({
      success: false,
      message: "Title and content are required"
    });
  }

  note.title = title.trim();
  note.content = content.trim();
  note.updatedAt = new Date().toISOString();

  res.json({
    success: true,
    message: "Note updated successfully",
    data: note
  });
});

// DELETE: Remove a note by ID
app.delete("/api/notes/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = notes.findIndex(item => item.id === id);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: "Note not found"
    });
  }

  const deletedNote = notes.splice(index, 1)[0];

  res.json({
    success: true,
    message: "Note deleted successfully",
    data: deletedNote
  });
});

// Handle invalid JSON request bodies
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({
      success: false,
      message: "Invalid JSON request body"
    });
  }

  next(err);
});

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found"
  });
});

// Start the API server
app.listen(PORT, () => {
  console.log(`Notes Manager API running at http://localhost:${PORT}`);
});
