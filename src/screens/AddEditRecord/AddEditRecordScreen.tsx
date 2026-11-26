import React, {useEffect, useState} from 'react';
import {
  Alert,
  SafeAreaView,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import {NativeStackScreenProps} from '@react-navigation/native-stack';

import {useHealthRecords} from '../../hooks/useHealthRecords';
import {HealthRecord} from '../../models/HealthRecord';
import {RootStackParamList} from '../../navigation/AppNavigator';

import {styles} from './AddEditRecordScreen.styles';

type Props = NativeStackScreenProps<
  RootStackParamList,
  'AddEditRecord'
>;

const MAX_STEPS = 100000;
const MAX_CALORIES = 20000;
const MAX_WATER = 10000;

const getToday = (): string => {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(
    today.getMonth() + 1,
  ).padStart(2, '0');
  const day = String(
    today.getDate(),
  ).padStart(2, '0');

  return `${year}-${month}-${day}`;
};

const formatDisplayDate = (date: string): string => {
  const parts = date.split('-');

  if (parts.length !== 3) {
    return date;
  }

  return `${parts[2]}/${parts[1]}/${parts[0]}`;
};

const AddEditRecordScreen = ({
  navigation,
  route,
}: Props) => {
  const {
    records,
    addRecord,
    updateRecord,
  } = useHealthRecords();

  const recordId = route.params?.recordId;

  const isEditing =
    recordId !== undefined;

  const existingRecord = isEditing
    ? records.find(
        record => record.id === recordId,
      )
    : undefined;

  const [date, setDate] = useState(
    existingRecord?.date || getToday(),
  );

  const [steps, setSteps] = useState(
    existingRecord
      ? String(existingRecord.steps)
      : '',
  );

  const [calories, setCalories] = useState(
    existingRecord
      ? String(existingRecord.calories)
      : '',
  );

  const [water, setWater] = useState(
    existingRecord
      ? String(existingRecord.water)
      : '',
  );

  const [errors, setErrors] = useState<{
    date?: string;
    steps?: string;
    calories?: string;
    water?: string;
  }>({});

  const [
    showDatePicker,
    setShowDatePicker,
  ] = useState(false);

  useEffect(() => {
    if (existingRecord) {
      setDate(existingRecord.date);
      setSteps(String(existingRecord.steps));
      setCalories(
        String(existingRecord.calories),
      );
      setWater(
        String(existingRecord.water),
      );
    }
  }, [existingRecord]);

  const validate = (): boolean => {
    const newErrors: {
      date?: string;
      steps?: string;
      calories?: string;
      water?: string;
    } = {};

    // Date validation
    if (!date.trim()) {
      newErrors.date =
        'Date is required.';
    } else {
      const enteredDate = new Date(
        `${date.trim()}T00:00:00`,
      );

      const today = new Date();

      today.setHours(
        0,
        0,
        0,
        0,
      );

      if (
        isNaN(
          enteredDate.getTime(),
        )
      ) {
        newErrors.date =
          'Enter a valid date.';
      } else if (
        enteredDate > today
      ) {
        newErrors.date =
          'Future dates are not allowed.';
      }
    }

    // Steps validation
    if (!steps.trim()) {
      newErrors.steps =
        'Steps are required.';
    } else if (
      !/^\d+$/.test(
        steps.trim(),
      )
    ) {
      newErrors.steps =
        'Enter a valid number of steps.';
    } else {
      const stepsValue =
        Number(steps);

      if (
        !Number.isSafeInteger(
          stepsValue,
        )
      ) {
        newErrors.steps =
          'Steps value is too large.';
      } else if (
        stepsValue >
        MAX_STEPS
      ) {
        newErrors.steps =
          `Steps cannot exceed ${MAX_STEPS.toLocaleString()}.`;
      }
    }

    // Calories validation
    if (!calories.trim()) {
      newErrors.calories =
        'Calories are required.';
    } else if (
      !/^\d+$/.test(
        calories.trim(),
      )
    ) {
      newErrors.calories =
        'Enter a valid calorie value.';
    } else {
      const caloriesValue =
        Number(calories);

      if (
        !Number.isSafeInteger(
          caloriesValue,
        )
      ) {
        newErrors.calories =
          'Calories value is too large.';
      } else if (
        caloriesValue >
        MAX_CALORIES
      ) {
        newErrors.calories =
          `Calories cannot exceed ${MAX_CALORIES.toLocaleString()} kcal.`;
      }
    }

    // Water validation
    if (!water.trim()) {
      newErrors.water =
        'Water intake is required.';
    } else if (
      !/^\d+$/.test(
        water.trim(),
      )
    ) {
      newErrors.water =
        'Enter a valid water intake.';
    } else {
      const waterValue =
        Number(water);

      if (
        !Number.isSafeInteger(
          waterValue,
        )
      ) {
        newErrors.water =
          'Water value is too large.';
      } else if (
        waterValue >
        MAX_WATER
      ) {
        newErrors.water =
          `Water intake cannot exceed ${MAX_WATER.toLocaleString()} ml.`;
      }
    }

    setErrors(newErrors);

    return (
      Object.keys(
        newErrors,
      ).length === 0
    );
  };

  const handleDateChange = (
    event: any,
    selectedDate?: Date,
  ) => {
    setShowDatePicker(false);

    if (!selectedDate) {
      return;
    }

    const year =
      selectedDate.getFullYear();

    const month =
      String(
        selectedDate.getMonth() + 1,
      ).padStart(2, '0');

    const day =
      String(
        selectedDate.getDate(),
      ).padStart(2, '0');

    setDate(
      `${year}-${month}-${day}`,
    );

    setErrors(prev => ({
      ...prev,
      date: undefined,
    }));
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
        await updateRecord(
          record,
        );

        Alert.alert(
          'Record Updated',
          'Your health record has been updated successfully.',
          [
            {
              text: 'OK',
              onPress: () =>
                navigation.goBack(),
            },
          ],
        );
      } else {
        await addRecord(
          record,
        );

        Alert.alert(
          'Record Added',
          'Your health record has been saved successfully.',
          [
            {
              text: 'OK',
              onPress: () =>
                navigation.goBack(),
            },
          ],
        );
      }
    } catch (error) {
      console.error(
        'Save error:',
        error,
      );

      Alert.alert(
        'Error',
        'Something went wrong while saving the record.',
      );
    }
  };

  return (
    <SafeAreaView
      style={styles.container}>
      <ScrollView
        contentContainerStyle={
          styles.content
        }
        showsVerticalScrollIndicator={
          false
        }
        keyboardShouldPersistTaps="handled">

        {/* Back */}
        <TouchableOpacity
          onPress={() =>
            navigation.goBack()
          }
          style={
            styles.backButtonContainer
          }>
          <Text
            style={
              styles.backButton
            }>
            ‹
          </Text>

          <Text
            style={
              styles.backButtonText
            }>
            Back
          </Text>
        </TouchableOpacity>

        {/* Header */}
        <View
          style={
            styles.header
          }>
          <Text
            style={
              styles.title
            }>
            {isEditing
              ? 'Edit Record'
              : 'Add Health Record'}
          </Text>

          <Text
            style={
              styles.subtitle
            }>
            {isEditing
              ? 'Update your daily health activity'
              : 'Record your daily health activity'}
          </Text>
        </View>

        {/* Form */}
        <View
          style={
            styles.formCard
          }>

          {/* Date */}
          <View
            style={
              styles.fieldContainer
            }>
            <Text
              style={
                styles.label
              }>
              Date
            </Text>

            <TouchableOpacity
              style={[
                styles.dateInput,
                errors.date &&
                  styles.inputError,
              ]}
              onPress={() =>
                setShowDatePicker(
                  true,
                )
              }>
              <Text
                style={
                  date
                    ? styles.dateInputText
                    : styles.datePlaceholder
                }>
                {date
                  ? formatDisplayDate(
                      date,
                    )
                  : 'Select date'}
              </Text>

              <Text
                style={
                  styles.calendarIcon
                }>
                📅
              </Text>
            </TouchableOpacity>

            <Text
              style={
                styles.dateHint
              }>
              Selected date:{' '}
              {date || 'None'}
            </Text>

            {showDatePicker && (
              <DateTimePicker
                value={
                  date
                    ? new Date(
                        `${date}T00:00:00`,
                      )
                    : new Date()
                }
                mode="date"
                display="default"
                maximumDate={
                  new Date()
                }
                onChange={
                  handleDateChange
                }
              />
            )}

            {errors.date && (
              <Text
                style={
                  styles.errorText
                }>
                {errors.date}
              </Text>
            )}
          </View>

          {/* Steps */}
          <View
            style={
              styles.fieldContainer
            }>
            <Text
              style={
                styles.label
              }>
              Steps Walked
            </Text>

            <TextInput
              value={steps}
              onChangeText={text => {
                setSteps(text);

                if (
                  errors.steps
                ) {
                  setErrors(
                    prev => ({
                      ...prev,
                      steps:
                        undefined,
                    }),
                  );
                }
              }}
              placeholder="Enter number of steps"
              placeholderTextColor="#9CA3AF"
              keyboardType="number-pad"
              style={[
                styles.input,
                errors.steps &&
                  styles.inputError,
              ]}
              maxLength={6}
            />

            <Text
              style={
                styles.fieldHint
              }>
              Maximum{' '}
              {MAX_STEPS.toLocaleString()}{' '}
              steps
            </Text>

            {errors.steps && (
              <Text
                style={
                  styles.errorText
                }>
                {errors.steps}
              </Text>
            )}
          </View>

          {/* Calories */}
          <View
            style={
              styles.fieldContainer
            }>
            <Text
              style={
                styles.label
              }>
              Calories Burned
            </Text>

            <View
              style={
                styles.inputWithUnit
              }>
              <TextInput
                value={
                  calories
                }
                onChangeText={
                  text => {
                    setCalories(
                      text,
                    );

                    if (
                      errors.calories
                    ) {
                      setErrors(
                        prev => ({
                          ...prev,
                          calories:
                            undefined,
                        }),
                      );
                    }
                  }
                }
                placeholder="Enter calories burned"
                placeholderTextColor="#9CA3AF"
                keyboardType="number-pad"
                style={[
                  styles.unitInput,
                  errors.calories &&
                    styles.inputError,
                ]}
                maxLength={5}
              />

              <Text
                style={
                  styles.unitText
                }>
                kcal
              </Text>
            </View>

            <Text
              style={
                styles.fieldHint
              }>
              Maximum{' '}
              {MAX_CALORIES.toLocaleString()}{' '}
              kcal
            </Text>

            {errors.calories && (
              <Text
                style={
                  styles.errorText
                }>
                {errors.calories}
              </Text>
            )}
          </View>

          {/* Water */}
          <View
            style={
              styles.fieldContainer
            }>
            <Text
              style={
                styles.label
              }>
              Water Intake
            </Text>

            <View
              style={
                styles.inputWithUnit
              }>
              <TextInput
                value={
                  water
                }
                onChangeText={
                  text => {
                    setWater(
                      text,
                    );

                    if (
                      errors.water
                    ) {
                      setErrors(
                        prev => ({
                          ...prev,
                          water:
                            undefined,
                        }),
                      );
                    }
                  }
                }
                placeholder="Enter water intake"
                placeholderTextColor="#9CA3AF"
                keyboardType="number-pad"
                style={[
                  styles.unitInput,
                  errors.water &&
                    styles.inputError,
                ]}
                maxLength={5}
              />

              <Text
                style={
                  styles.unitText
                }>
                ml
              </Text>
            </View>

            <Text
              style={
                styles.fieldHint
              }>
              Maximum{' '}
              {MAX_WATER.toLocaleString()}{' '}
              ml
            </Text>

            {errors.water && (
              <Text
                style={
                  styles.errorText
                }>
                {errors.water}
              </Text>
            )}
          </View>

          {/* Save */}
          <TouchableOpacity
            style={
              styles.saveButton
            }
            onPress={
              handleSave
            }>
            <Text
              style={
                styles.saveButtonText
              }>
              {isEditing
                ? 'Update Record'
                : 'Save Record'}
            </Text>
          </TouchableOpacity>

          {/* Cancel */}
          <TouchableOpacity
            style={
              styles.cancelButton
            }
            onPress={() =>
              navigation.goBack()
            }>
            <Text
              style={
                styles.cancelButtonText
              }>
              Cancel
            </Text>
          </TouchableOpacity>
        </View>

        {/* Information */}
        <View
          style={
            styles.infoCard
          }>
          <Text
            style={
              styles.infoIcon
            }>
            ℹ️
          </Text>

          <View
            style={
              styles.infoContent
            }>
            <Text
              style={
                styles.infoTitle
              }>
              Keep your records accurate
            </Text>

            <Text
              style={
                styles.infoText
              }>
              Record your daily activity
              regularly to keep your
              HealthMate dashboard up
              to date.
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default AddEditRecordScreen;