import {db} from '../database/database';
import {HealthRecord} from '../models/HealthRecord';

export const addHealthRecord = async (
  record: HealthRecord,
): Promise<void> => {
  await db.execute(
    `
      INSERT INTO health_records
      (date, steps, calories, water)
      VALUES (?, ?, ?, ?)
    `,
    [
      record.date,
      record.steps,
      record.calories,
      record.water,
    ],
  );
};

export const getHealthRecords = (): HealthRecord[] => {
  const result = db.executeSync(`
    SELECT id, date, steps, calories, water
    FROM health_records
    ORDER BY date DESC, id DESC
  `);

  return result.rows as unknown as HealthRecord[];
};

export const getHealthRecordById = (
  id: number,
): HealthRecord | null => {
  const result = db.executeSync(
    `
      SELECT id, date, steps, calories, water
      FROM health_records
      WHERE id = ?
    `,
    [id],
  );

  if (result.rows.length === 0) {
    return null;
  }

  return result.rows[0] as unknown as HealthRecord;
};

export const updateHealthRecord = async (
  record: HealthRecord,
): Promise<void> => {
  if (record.id === undefined) {
    throw new Error('Cannot update a health record without an ID.');
  }

  await db.execute(
    `
      UPDATE health_records
      SET date = ?,
          steps = ?,
          calories = ?,
          water = ?
      WHERE id = ?
    `,
    [
      record.date,
      record.steps,
      record.calories,
      record.water,
      record.id,
    ],
  );
};

export const deleteHealthRecord = async (
  id: number,
): Promise<void> => {
  await db.execute(
    `
      DELETE FROM health_records
      WHERE id = ?
    `,
    [id],
  );
};