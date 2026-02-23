const express = require('express');
const app = express();
const PORT = 3000;
let items=[];

// Middleware to parse JSON (useful for your addItem function later)
app.use(express.json());

// Serve your frontend files
app.use(express.static('./')); 
app.post('/api/items', (req, res) => {
    const newItem = req.body;
    items.push(newItem);
    console.log("Current Items:", items);
    res.status(201).send({ message: "Item added successfully!", items });
});

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});