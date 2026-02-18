const express = require('express');
const cors = require('cors');
const fs = require('fs');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 5000;

app.post('/book', (req, res) => {
    const booking = req.body;

    let bookings = [];
    if (fs.existsSync('bookings.json')) {
        bookings = JSON.parse(fs.readFileSync('bookings.json'));
    }

    bookings.push(booking);
    fs.writeFileSync('bookings.json', JSON.stringify(bookings, null, 2));

    res.json({ message: "Booking Successful!" });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});