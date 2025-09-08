const express = require('express');
const path = require('path');
const fetch = require('node-fetch');

const app = express();
const PORT = 3000;

const API_KEY = 'd24a6915';

app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/movie', async (req, res) => {
    const movieTitle = req.query.title;
    if (!movieTitle) {
        return res.status(400).json({ error: 'Movie title is required' });
    }

    const apiUrl = `https://www.omdbapi.com/?t=${encodeURIComponent(movieTitle)}&apikey=${API_KEY}`;

    try {
        const response = await fetch(apiUrl);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();

        if (data.Response === 'False') {
            return res.status(404).json({ error: data.Error });
        }

        res.json(data);
    } catch (error) {
        // This is the key change: log the specific error
        console.error('SERVER-SIDE ERROR:', error);
        res.status(500).json({ error: 'An internal server error occurred.' });
    }
});

app.listen(PORT, () => {
    console.log(`Server listening at http://localhost:${PORT}`);
});