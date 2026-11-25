import {open} from '@op-engineering/op-sqlite';

export const db = open({
  name: 'HealthMate.db',
});

export const initialiseDatabase = (): void => {
  db.execute(`
    CREATE TABLE IF NOT EXISTS health_records (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      date TEXT NOT NULL,
      steps INTEGER NOT NULL,
      calories INTEGER NOT NULL,
      water INTEGER NOT NULL
    )
  `);
};