import React, {useMemo, useState} from 'react';

import {
  Alert,
  SafeAreaView,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import {useHealthRecords} from '../../hooks/useHealthRecords';
import {styles} from './HealthRecordsScreen.styles';

const HealthRecordsScreen = ({navigation}: any) => {
  const {records, deleteRecord} = useHealthRecords();

  const [searchDate, setSearchDate] = useState('');

  const filteredRecords = useMemo(() => {
    const search = searchDate.trim();

    if (!search) {
      return records;
    }

    return records.filter(record =>
      record.date.includes(search),
    );
  }, [records, searchDate]);

  const handleDelete = (id: number) => {
    Alert.alert(
      'Delete Record',
      'Are you sure you want to delete this health record?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteRecord(id);

              Alert.alert(
                'Record Deleted',
                'The health record has been deleted successfully.',
              );
            } catch (error) {
              console.error('Delete error:', error);

              Alert.alert(
                'Error',
                'Something went wrong while deleting the record.',
              );
            }
          },
        },
      ],
    );
  };

  const formatDate = (date: string): string => {
    const parts = date.split('-');

    if (parts.length !== 3) {
      return date;
    }

    return `${parts[2]}/${parts[1]}/${parts[0]}`;
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>

        {/* Header */}
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButtonContainer}>
          <Text style={styles.backButton}>‹</Text>
          <Text style={styles.backButtonText}>Back</Text>
        </TouchableOpacity>

        <View style={styles.header}>
          <Text style={styles.title}>Health Records</Text>

          <Text style={styles.subtitle}>
            View and manage your previous activities
          </Text>
        </View>

        {/* Search */}
        <View style={styles.searchCard}>
          <View style={styles.searchHeader}>
            <View>
              <Text style={styles.searchTitle}>Find a record</Text>
              <Text style={styles.searchHint}>
                Search using a date
              </Text>
            </View>

            {searchDate.length > 0 && (
              <TouchableOpacity
                onPress={() => setSearchDate('')}
                style={styles.clearButton}>
                <Text style={styles.clearButtonText}>Clear</Text>
              </TouchableOpacity>
            )}
          </View>

          <TextInput
            value={searchDate}
            onChangeText={setSearchDate}
            placeholder="YYYY-MM-DD"
            placeholderTextColor="#9CA3AF"
            style={styles.searchInput}
            keyboardType="numbers-and-punctuation"
            autoCapitalize="none"
          />

          <Text style={styles.searchExample}>
            Example: 2026-11-25
          </Text>
        </View>

        {/* Records */}
        {filteredRecords.length === 0 ? (
          <View style={styles.emptyCard}>
            <View style={styles.emptyIconContainer}>
              <Text style={styles.emptyIcon}>📋</Text>
            </View>

            <Text style={styles.emptyTitle}>
              {records.length === 0
                ? 'No records yet'
                : 'No matching records'}
            </Text>

            <Text style={styles.emptyText}>
              {records.length === 0
                ? 'Add your first health record to start tracking your daily activity.'
                : 'No record was found for that date. Try another date.'}
            </Text>

            {records.length === 0 && (
              <TouchableOpacity
                style={styles.primaryButton}
                onPress={() =>
                  navigation.navigate('AddEditRecord')
                }>
                <Text style={styles.primaryButtonText}>
                  + Add First Record
                </Text>
              </TouchableOpacity>
            )}
          </View>
        ) : (
          <View style={styles.recordsContainer}>
            <View style={styles.resultsHeader}>
              <Text style={styles.resultCount}>
                {filteredRecords.length}{' '}
                {filteredRecords.length === 1
                  ? 'record'
                  : 'records'}
              </Text>

              {searchDate.trim() !== '' && (
                <Text style={styles.filteredText}>
                  Filtered
                </Text>
              )}
            </View>

            {filteredRecords.map(record => (
              <View
                key={record.id}
                style={styles.recordCard}>

                {/* Record header */}
                <View style={styles.recordHeader}>
                  <View style={styles.dateSection}>
                    <Text style={styles.dateLabel}>
                      Activity Date
                    </Text>

                    <Text style={styles.dateText}>
                      {formatDate(record.date)}
                    </Text>

                    <Text style={styles.dateSubtext}>
                      {record.date}
                    </Text>
                  </View>

                  <View style={styles.recordBadge}>
                    <Text style={styles.recordBadgeText}>
                      Health
                    </Text>
                  </View>
                </View>

                {/* Statistics */}
                <View style={styles.statsRow}>
                  <View style={styles.statItem}>
                    <View style={styles.iconCircle}>
                      <Text style={styles.statIcon}>🚶</Text>
                    </View>

                    <Text style={styles.statValue}>
                      {record.steps.toLocaleString()}
                    </Text>

                    <Text style={styles.statLabel}>
                      Steps
                    </Text>
                  </View>

                  <View style={styles.divider} />

                  <View style={styles.statItem}>
                    <View style={styles.iconCircle}>
                      <Text style={styles.statIcon}>🔥</Text>
                    </View>

                    <Text style={styles.statValue}>
                      {record.calories.toLocaleString()}
                    </Text>

                    <Text style={styles.statLabel}>
                      kcal
                    </Text>
                  </View>

                  <View style={styles.divider} />

                  <View style={styles.statItem}>
                    <View style={styles.iconCircle}>
                      <Text style={styles.statIcon}>💧</Text>
                    </View>

                    <Text style={styles.statValue}>
                      {record.water.toLocaleString()}
                    </Text>

                    <Text style={styles.statLabel}>
                      ml
                    </Text>
                  </View>
                </View>

                {/* Actions */}
                <View style={styles.actions}>
                  <TouchableOpacity
                    style={styles.editButton}
                    onPress={() =>
                      navigation.navigate(
                        'AddEditRecord',
                        {
                          recordId: record.id,
                        },
                      )
                    }>
                    <Text style={styles.editButtonIcon}>✎</Text>

                    <Text style={styles.editButtonText}>
                      Edit Record
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.deleteButton}
                    onPress={() =>
                      handleDelete(record.id!)
                    }>
                    <Text style={styles.deleteButtonIcon}>
                      🗑
                    </Text>

                    <Text style={styles.deleteButtonText}>
                      Delete
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        )}
      </ScrollView>

      {/* Floating Add Button */}
      <TouchableOpacity
        style={styles.floatingButton}
        onPress={() =>
          navigation.navigate('AddEditRecord')
        }>
        <Text style={styles.floatingButtonText}>+</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default HealthRecordsScreen;