import {useHealthContext} from '../context/HealthContext';

export const useHealthRecords = () => {
  return useHealthContext();
};