const mysql = require('mysql2/promise');

//.env andmebaasi seadistused
require('dotenv').config();

// Loo ühendus andmebaasiga
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

// Testi ühendust andmebaasiga
async function testYhendus() {
    await pool.query('SELECT 1');
    console.log('Ühendus olemas');
}

async function getNews() {
    const [rows] = await pool.query('SELECT * FROM news');
    return rows;
}

async function getNewsById(id) {
    const [rows] = await pool.query('SELECT * FROM news WHERE id = ?', [id]);
    return rows[0];
}

async function createNews(title, content) {
    return pool.execute('INSERT INTO news (title, content, date) VALUES (?, ?, ?)', [title, content, new Date()]);
}

async function deleteNewsById(id) {
    return pool.query('DELETE FROM news WHERE id = ?', [id])
}

async function updateNews(id, title, content) {
    return pool.query(
        'UPDATE news SET title = ?, content = ? WHERE id = ?',
        [title, content, id]
    );
}


module.exports = {
    getNews,
    getNewsById,
    createNews,
    deleteNewsById,
    updateNews
};

testYhendus();