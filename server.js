require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();
const moviesRouter = require('./routes/movies');
const { notFoundHandler, errorHandler } = require('./middlewares/errorHandlers');

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));

app.use((req, res, next) => {
    if (req.url.startsWith('/images')) {
        console.log(`Static file requested: ${req.url}`);
    }
    next();
});

app.use(express.json());
app.use(express.static('public'));

app.use('/api/movies', moviesRouter);

app.use(notFoundHandler);
app.use(errorHandler);

const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
