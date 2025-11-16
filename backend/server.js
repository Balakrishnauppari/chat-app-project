const express = require('express');
const cors = require('cors');
const { sessions, conversationHistory, generateNewSessionId, newChatResponse } = require('./mockData');

const app = express();
const PORT = 5000;

app.use(cors()); // Allow frontend to connect
app.use(express.json()); // To parse POST requests

// --- API Endpoints ---

// 1. Returns a list of all mock session IDs/titles for the sidebar.
app.get('/api/sessions', (req, res) => {
    res.json(sessions);
});

// 2. Returns a new, unique mock session ID.
app.get('/api/new-chat', (req, res) => {
    const newId = generateNewSessionId();
    // In a real app, you would save this new session to a DB.
    // Here, we just return the ID for the frontend to use.
    res.json({ sessionId: newId });
});

// 3. Returns the full mock conversation history for a given session ID.
app.get('/api/session/:id', (req, res) => {
    const { id } = req.params;
    const history = conversationHistory[id] || [];
    res.json(history);
});

// 4. Accepts a user question and returns a mock structured (tabular) response.
app.post('/api/chat/:id', (req, res) => {
    const { id } = req.params;
    const { question } = req.body;

    if (!question) {
        return res.status(400).json({ error: 'Question is required.' });
    }

    // Add user message to mock history
    if (!conversationHistory[id]) {
        conversationHistory[id] = [];
        sessions.push({ id: id, title: question.substring(0, 30) + '...' }); // Create new session title
    }
    conversationHistory[id].push({ sender: 'user', text: question });

    // Add bot response to mock history
    const botResponse = {
        sender: 'bot',
        text: newChatResponse.description,
        data: newChatResponse.tableData,
    };
    conversationHistory[id].push(botResponse);

    // Return the response object to the frontend
    res.json(newChatResponse);
});

// --- Start Server ---
app.listen(PORT, () => {
    console.log(`Backend server running on http://localhost:${PORT}`);
});