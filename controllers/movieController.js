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
    }
};

module.exports = movieController;
