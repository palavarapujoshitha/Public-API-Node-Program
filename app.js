const express = require('express');
const fetch = require('node-fetch');
const path = require('path');

const app = express();
const PORT = 3000;
const API_KEY = 'd24a6915';

app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.post('/search', async (req, res) => {
    const movieTitle = req.body.title;

    if (!movieTitle) {
        return res.status(400).json({ error: 'Movie title is required' });
    }

    const url = `https://www.omdbapi.com/?t=saw&apikey=d24a6915`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.Response === 'False') {
            return res.status(404).json({ error: 'Movie not found' });
        }

        res.json(data);
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
