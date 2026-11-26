import {db} from './database';

export const seedDummyRecords = async (): Promise<void> => {
  const result = db.executeSync(`
    SELECT COUNT(*) as count
    FROM health_records
  `);

  const count = Number(
    (result.rows[0] as any)?.count ?? 0,
  );

  // Don't insert duplicates if records already exist.
  if (count > 0) {
    return;
  }

  const dummyRecords = [
    ['2026-11-26', 8420, 1850, 2400],
    ['2026-11-25', 10520, 2140, 3100],
    ['2026-11-24', 7340, 1720, 2200],
    ['2026-11-23', 11850, 2380, 3500],
    ['2026-11-22', 9650, 2010, 2800],
    ['2026-11-21', 6210, 1540, 1900],
  ];

  for (const [
    date,
    steps,
    calories,
    water,
  ] of dummyRecords) {
    await db.execute(
      `
        INSERT INTO health_records
        (date, steps, calories, water)
        VALUES (?, ?, ?, ?)
      `,
      [date, steps, calories, water],
    );
  }
};