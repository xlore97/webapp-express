const db = require('../config/db');

const movieController = {
    async index(req, res, next) {
        try {
            const [movies] = await db.query('SELECT * FROM movies');
            res.json(movies);
        } catch (error) {
            next(error);
        }
    },

    async show(req, res, next) {
        try {
            const [movie] = await db.query('SELECT * FROM movies WHERE id = ?', [req.params.id]);
            if (movie.length === 0) {
                return res.status(404).json({ error: 'Movie not found' });
            }

            const [reviews] = await db.query('SELECT * FROM reviews WHERE movie_id = ?', [req.params.id]);

            res.json({
                ...movie[0],
                reviews
            });
        } catch (error) {
            next(error);
        }
    },

    async createReview(req, res, next) {
        try {
            const { movie_id, name, vote, text } = req.body;

            if (!movie_id || !name || !vote || !text) {
                return res.status(400).json({ error: 'movie_id, name, vote e text sono obbligatori' });
            }

            if (vote < 1 || vote > 5) {
                return res.status(400).json({ error: 'Il vote deve essere tra 1 e 5' });
            }

            const [movie] = await db.query('SELECT * FROM movies WHERE id = ?', [movie_id]);
            if (movie.length === 0) {
                return res.status(404).json({ error: 'Movie not found' });
            }

            const [result] = await db.query(
                'INSERT INTO reviews (movie_id, name, vote, text) VALUES (?, ?, ?, ?)',
                [movie_id, name, vote, text]
            );

            res.status(201).json({
                message: 'Recensione creata con successo',
                review: {
                    id: result.insertId,
                    movie_id,
                    name,
                    vote,
                    text
                }
            });
        } catch (error) {
            next(error);
        }
    }
};

module.exports = movieController;
