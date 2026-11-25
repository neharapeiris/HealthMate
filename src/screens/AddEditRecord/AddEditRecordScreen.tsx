import React, {useEffect, useState} from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import {useHealthRecords} from '../../hooks/useHealthRecords';
import {HealthRecord} from '../../models/HealthRecord';

const getToday = (): string => {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
};

const MAX_STEPS = 100000;
const MAX_CALORIES = 20000;
const MAX_WATER = 10000;

const AddEditRecordScreen = ({navigation, route}: any) => {
  const {records, addRecord, updateRecord} = useHealthRecords();

  const recordId = route?.params?.recordId;
  const isEditing = recordId !== undefined;

  const existingRecord = isEditing
    ? records.find(record => record.id === recordId)
    : undefined;

  const [date, setDate] = useState(
    existingRecord?.date ?? getToday(),
  );

  const [steps, setSteps] = useState(
    existingRecord ? String(existingRecord.steps) : '',
  );

  const [calories, setCalories] = useState(
    existingRecord ? String(existingRecord.calories) : '',
  );

  const [water, setWater] = useState(
    existingRecord ? String(existingRecord.water) : '',
  );

  const [errors, setErrors] = useState<{
    date?: string;
    steps?: string;
    calories?: string;
    water?: string;
  }>({});

  useEffect(() => {
    if (isEditing && !existingRecord) {
      Alert.alert(
        'Record not found',
        'The selected health record could not be found.',
        [
          {
            text: 'OK',
            onPress: () => navigation.goBack(),
          },
        ],
      );
    }
  }, [isEditing, existingRecord, navigation]);

  const validate = (): boolean => {
    const newErrors: {
      date?: string;
      steps?: string;
      calories?: string;
      water?: string;
    } = {};

    if (!date.trim()) {
      newErrors.date = 'Date is required.';
    } else {
      const enteredDate = new Date(`${date.trim()}T00:00:00`);
      const today = new Date();

      today.setHours(0, 0, 0, 0);

      if (isNaN(enteredDate.getTime())) {
        newErrors.date = 'Enter a valid date.';
      } else if (enteredDate > today) {
        newErrors.date = 'Future dates are not allowed.';
      }
    }

    // Steps validation
    if (!steps.trim()) {
      newErrors.steps = 'Steps are required.';
    } else if (!/^\d+$/.test(steps.trim())) {
      newErrors.steps = 'Enter a valid number of steps.';
    } else {
      const stepsValue = Number(steps);

      if (!Number.isSafeInteger(stepsValue)) {
        newErrors.steps = 'Steps value is too large.';
      } else if (stepsValue > MAX_STEPS) {
        newErrors.steps = `Steps cannot exceed ${MAX_STEPS.toLocaleString()}.`;
      }
    }

    // Calories validation
    if (!calories.trim()) {
      newErrors.calories = 'Calories are required.';
    } else if (!/^\d+$/.test(calories.trim())) {
      newErrors.calories = 'Enter a valid calorie value.';
    } else {
      const caloriesValue = Number(calories);

      if (!Number.isSafeInteger(caloriesValue)) {
        newErrors.calories = 'Calories value is too large.';
      } else if (caloriesValue > MAX_CALORIES) {
        newErrors.calories =
          `Calories cannot exceed ${MAX_CALORIES.toLocaleString()} kcal.`;
      }
    }

    // Water validation
    if (!water.trim()) {
      newErrors.water = 'Water intake is required.';
    } else if (!/^\d+$/.test(water.trim())) {
      newErrors.water = 'Enter a valid water intake.';
    } else {
      const waterValue = Number(water);

      if (!Number.isSafeInteger(waterValue)) {
        newErrors.water = 'Water value is too large.';
      } else if (waterValue > MAX_WATER) {
        newErrors.water =
          `Water intake cannot exceed ${MAX_WATER.toLocaleString()} ml.`;
      }
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validate()) {
      return;
    }

    const record: HealthRecord = {
      id: existingRecord?.id,
      date: date.trim(),
      steps: Number(steps),
      calories: Number(calories),
      water: Number(water),
    };

    try {
      if (isEditing) {
        await updateRecord(record);

        Alert.alert(
          'Record Updated',
          'Your health record has been updated successfully.',
          [
            {
              text: 'OK',
              onPress: () => navigation.goBack(),
            },
          ],
        );
      } else {
        await addRecord(record);

        Alert.alert(
          'Record Added',
          'Your health record has been saved successfully.',
          [
            {
              text: 'OK',
              onPress: () => navigation.goBack(),
            },
          ],
        );
      }
    } catch (error) {
      Alert.alert(
        'Error',
        'Something went wrong while saving the record.',
      );
    }
  };

  const renderInput = (
    label: string,
    value: string,
    onChangeText: (value: string) => void,
    placeholder: string,
    keyboardType: 'default' | 'numeric',
    error?: string,
  ) => {
    return (
      <View style={styles.fieldContainer}>
        <Text style={styles.label}>{label}</Text>

        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="#9CA3AF"
          keyboardType={keyboardType}
          style={[
            styles.input,
            error ? styles.inputError : null,
          ]}
        />

        {error ? (
          <Text style={styles.errorText}>{error}</Text>
        ) : null}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={
          Platform.OS === 'ios' ? 'padding' : undefined
        }>
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled">

          <TouchableOpacity
            onPress={() => navigation.goBack()}>
            <Text style={styles.backButton}>‹ Back</Text>
          </TouchableOpacity>

          <Text style={styles.title}>
            {isEditing
              ? 'Edit Health Record'
              : 'Add Health Record'}
          </Text>

          <Text style={styles.subtitle}>
            {isEditing
              ? 'Update your health activity'
              : 'Record your daily health activities'}
          </Text>

          <View style={styles.card}>
            {renderInput(
              'Date',
              date,
              setDate,
              'YYYY-MM-DD',
              'default',
              errors.date,
            )}

            {renderInput(
              'Steps walked',
              steps,
              setSteps,
              'e.g. 7850',
              'numeric',
              errors.steps,
            )}

            {renderInput(
              'Calories burned (kcal)',
              calories,
              setCalories,
              'e.g. 420',
              'numeric',
              errors.calories,
            )}

            {renderInput(
              'Water intake (ml)',
              water,
              setWater,
              'e.g. 2000',
              'numeric',
              errors.water,
            )}

            <TouchableOpacity
              style={styles.saveButton}
              onPress={handleSave}>
              <Text style={styles.saveButtonText}>
                {isEditing
                  ? 'Update Record'
                  : 'Save Record'}
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F9FC',
  },

  keyboardContainer: {
    flex: 1,
  },

  content: {
    padding: 24,
    paddingBottom: 40,
  },

  backButton: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2563EB',
  },

  title: {
    marginTop: 20,
    fontSize: 30,
    fontWeight: '800',
    color: '#111827',
  },

  subtitle: {
    marginTop: 6,
    fontSize: 15,
    color: '#6B7280',
  },

  card: {
    marginTop: 28,
    padding: 22,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    elevation: 3,
  },

  fieldContainer: {
    marginBottom: 20,
  },

  label: {
    marginBottom: 8,
    fontSize: 14,
    fontWeight: '700',
    color: '#374151',
  },

  input: {
    height: 50,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    color: '#111827',
    fontSize: 16,
  },

  inputError: {
    borderColor: '#DC2626',
  },

  errorText: {
    marginTop: 5,
    fontSize: 12,
    color: '#DC2626',
  },

  saveButton: {
    marginTop: 4,
    paddingVertical: 16,
    borderRadius: 14,
    backgroundColor: '#2563EB',
    alignItems: 'center',
  },

  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});

export default AddEditRecordScreen;