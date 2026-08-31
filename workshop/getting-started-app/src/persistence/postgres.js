const { Pool } = require('pg');

const pool = new Pool({
    host: process.env.DB_HOST || 'postgres',
    port: process.env.DB_PORT || 5432,
    user: process.env.DB_USER || 'todo',
    password: process.env.DB_PASSWORD || 'todo_password',
    database: process.env.DB_NAME || 'todo',
});

async function init() {
    await pool.query(`
        CREATE TABLE IF NOT EXISTS todo_items (
            id varchar(36),
            name varchar(255),
            completed boolean
        )
    `);

    console.log(
        `Connected to postgres db at host ${process.env.DB_HOST || 'postgres'}`
    );
}

async function teardown() {
    await pool.end();
}

async function getItems() {
    const result = await pool.query(
        'SELECT * FROM todo_items'
    );

    return result.rows;
}

async function getItem(id) {
    const result = await pool.query(
        'SELECT * FROM todo_items WHERE id = $1',
        [id]
    );

    return result.rows[0];
}

async function storeItem(item) {
    await pool.query(
        'INSERT INTO todo_items (id, name, completed) VALUES ($1, $2, $3)',
        [item.id, item.name, item.completed]
    );
}

async function updateItem(id, item) {
    await pool.query(
        'UPDATE todo_items SET name = $1, completed = $2 WHERE id = $3',
        [item.name, item.completed, id]
    );
}

async function removeItem(id) {
    await pool.query(
        'DELETE FROM todo_items WHERE id = $1',
        [id]
    );
}

module.exports = {
    init,
    teardown,
    getItems,
    getItem,
    storeItem,
    updateItem,
    removeItem,
};