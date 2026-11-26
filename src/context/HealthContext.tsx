import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react';

import {HealthRecord} from '../models/HealthRecord';
import {
  addHealthRecord,
  deleteHealthRecord,
  getHealthRecords,
  updateHealthRecord,
} from '../services/HealthRecordService';
import {initialiseDatabase} from '../database/database';
import {seedDummyRecords} from '../database/SeedDatabase';

interface HealthContextType {
  records: HealthRecord[];
  loading: boolean;
  refreshRecords: () => void;
  addRecord: (record: HealthRecord) => Promise<void>;
  updateRecord: (record: HealthRecord) => Promise<void>;
  deleteRecord: (id: number) => Promise<void>;
}

const HealthContext = createContext<HealthContextType>({
  records: [],
  loading: true,
  refreshRecords: () => {},
  addRecord: async () => {},
  updateRecord: async () => {},
  deleteRecord: async () => {},
});

export const HealthProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [records, setRecords] = useState<HealthRecord[]>([]);
  const [loading, setLoading] = useState(true);

  const refreshRecords = () => {
    try {
      const data = getHealthRecords();

      setRecords(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Failed to load health records:', error);
      setRecords([]);
    }
  };

  useEffect(() => {
    const initialise = async () => {
      try {
        initialiseDatabase();
        await seedDummyRecords();
        refreshRecords();
      } catch (error) {
        console.error(
          'Database setup failed:',
          error,
        );
      } finally {
        setLoading(false);
      }
    };

    initialise();
  }, []);

  const addRecord = async (
    record: HealthRecord,
  ): Promise<void> => {
    try {
      await addHealthRecord(record);

      // Refresh only after the database operation finishes
      refreshRecords();
    } catch (error) {
      console.error('Failed to add record:', error);
      throw error;
    }
  };

  const updateRecord = async (
    record: HealthRecord,
  ): Promise<void> => {
    try {
      await updateHealthRecord(record);

      // Refresh only after the database operation finishes
      refreshRecords();
    } catch (error) {
      console.error('Failed to update record:', error);
      throw error;
    }
  };

  const deleteRecord = async (
    id: number,
  ): Promise<void> => {
    try {
      await deleteHealthRecord(id);

      // Refresh only after the database operation finishes
      refreshRecords();
    } catch (error) {
      console.error('Failed to delete record:', error);
      throw error;
    }
  };

  return (
    <HealthContext.Provider
      value={{
        records,
        loading,
        refreshRecords,
        addRecord,
        updateRecord,
        deleteRecord,
      }}>
      {children}
    </HealthContext.Provider>
  );
};

export const useHealthContext = () => {
  return useContext(HealthContext);
};