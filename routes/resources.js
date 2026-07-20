const express = require('express');
const router = express.Router();
const pool = require('../db/pool');

router.get('/', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM resources ORDER BY id');
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT * FROM resources WHERE id = $1',
            [parseInt(req.params.id)]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Resource not found' });
        }
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
});

router.post('/', async (req, res) => {
    const { name, completed } = req.body;

    if (typeof name !== 'string' || name.trim() === '') {
        return res.status(400).json({ error: 'Field "name" is required and must be a non-empty string' });
    }

    try {
        const result = await pool.query(
            'INSERT INTO resources (name, completed) VALUES ($1, $2) RETURNING *',
            [name, completed === undefined ? false : completed]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
});

router.put('/:id', async (req, res) => {
    const { name, completed } = req.body;

    try {
        const result = await pool.query(
            `UPDATE resources
             SET name = COALESCE($1, name),
                 completed = COALESCE($2, completed)
             WHERE id = $3
             RETURNING *`,
            [
                name === undefined ? null : name,
                completed === undefined ? null : completed,
                parseInt(req.params.id)
            ]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Resource not found' });
        }
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const result = await pool.query(
            'DELETE FROM resources WHERE id = $1 RETURNING *',
            [parseInt(req.params.id)]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Resource not found' });
        }
        res.status(204).send();
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
});

module.exports = router;