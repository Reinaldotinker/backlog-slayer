const express = require('express');
const app = express();
const PORT = 8080; 

// 1. Set up EJS as the templating engine
app.set('view engine', 'ejs');

// 2. Middleware to parse incoming form data
app.use(express.urlencoded({ extended: true }));

// 3. In-memory array acting as our temporary database
let backlog = [
    { id: 1, title: 'Elden Ring', platform: 'PC', genre: 'RPG' },
    { id: 2, title: 'Metroid Prime', platform: 'Nintendo Switch', genre: 'Action' }
];

// 4. GET Route: Home Dashboard Page ('/')
app.get('/', (req, res) => {
    res.render('home', { randomGame: null });
});

// 4b. POST Route: Execute the Random Selector Logic
app.post('/slay', (req, res) => {
    if (backlog.length === 0) {
        return res.render('home', { 
            randomGame: { title: 'No games added yet!', platform: 'N/A', genre: 'N/A' } 
        });
    }
    const randomIndex = Math.floor(Math.random() * backlog.length);
    const chosenGame = backlog[randomIndex];
    res.render('home', { randomGame: chosenGame });
});

// 5. GET Route: View Backlog Page ('/backlog')
app.get('/backlog', (req, res) => {
    res.render('backlog', { games: backlog });
});

// 6. GET Route: Add Game Page ('/backlog/add')
app.get('/backlog/add', (req, res) => {
    res.render('add-game');
});

// 6b. POST Route: Process Form Submission
app.post('/backlog/add', (req, res) => {
    const { title, platform, genre } = req.body;
    const newId = Date.now();

    backlog.push({
        id: newId,
        title: title,
        platform: platform,
        genre: genre
    });

    res.redirect('/backlog');
});

// 6c. GET Route: Delete / Mark Game as Completed
app.get('/backlog/delete/:id', (req, res) => {
    const gameId = parseInt(req.params.id);
    backlog = backlog.filter(game => game.id !== gameId);
    res.redirect('/backlog');
});

// 7. Start the server on Port 8080
app.listen(PORT, () => {
    console.log(`The Backlog Slayer is running at http://localhost:${PORT}`);
});