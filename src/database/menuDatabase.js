export const DATABASE_NAME = 'little_lemon';

export async function initDatabase(db) {
  await db.execAsync(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS menu (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      name        TEXT    NOT NULL,
      price       REAL    NOT NULL,
      description TEXT,
      image       TEXT,
      category    TEXT
    );
  `);
}

export async function countMenuItems(db) {
  const row = await db.getFirstAsync('SELECT COUNT(*) AS count FROM menu');
  return row?.count ?? 0;
}

export async function saveMenuItems(db, items) {
  await db.withTransactionAsync(async () => {
    for (const item of items) {
      await db.runAsync(
        'INSERT INTO menu (name, price, description, image, category) VALUES (?, ?, ?, ?, ?)',
        item.name,
        item.price,
        item.description,
        item.image,
        item.category,
      );
    }
  });
}

export async function getMenuItems(db, { query = '', categories = [] } = {}) {
  const conditions = [];
  const params = [];

  if (query.trim()) {
    conditions.push('name LIKE ?');
    params.push(`%${query.trim()}%`);
  }

  if (categories.length > 0) {
    const placeholders = categories.map(() => '?').join(', ');
    conditions.push(`category IN (${placeholders})`);
    params.push(...categories);
  }

  const where = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
  return db.getAllAsync(`SELECT * FROM menu ${where} ORDER BY id`, params);
}

export async function getMenuItemById(db, id) {
  return db.getFirstAsync('SELECT * FROM menu WHERE id = ?', Number(id));
}
