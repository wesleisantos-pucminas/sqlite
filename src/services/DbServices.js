import * as SQLite from 'expo-sqlite';

const Database = {
  getConnection: async () => {
    const db = await SQLite.openDatabaseAsync('fuel_manager.db');

    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS gastos (
        id INTEGER PRIMARY KEY NOT NULL,
        tipo INT NOT NULL,
        data TEXT NOT NULL,
        preco REAL NOT NULL,
        quantidade REAL NOT NULL,
        odometro REAL NOT NULL
      );
    `);

    return db;
  },
};

export default Database;