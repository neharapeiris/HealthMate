import React, {useMemo, useState} from 'react';
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import {useHealthRecords} from '../../hooks/useHealthRecords';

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
      'Are you sure you want to delete this record?',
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
        keyboardShouldPersistTaps="handled">

        <TouchableOpacity
          onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>‹ Back</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Health Records</Text>

        <Text style={styles.subtitle}>
          View and manage your previous activities
        </Text>

        <View style={styles.searchContainer}>
          <Text style={styles.searchLabel}>
            Search by date
          </Text>

          <TextInput
            value={searchDate}
            onChangeText={setSearchDate}
            placeholder="e.g. 2026-11-25"
            placeholderTextColor="#9CA3AF"
            style={styles.searchInput}
          />

          {searchDate.length > 0 ? (
            <TouchableOpacity
              style={styles.clearButton}
              onPress={() => setSearchDate('')}>
              <Text style={styles.clearButtonText}>
                Clear
              </Text>
            </TouchableOpacity>
          ) : null}
        </View>

        {filteredRecords.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyIcon}>📋</Text>

            <Text style={styles.emptyTitle}>
              {records.length === 0
                ? 'No records yet'
                : 'No matching records'}
            </Text>

            <Text style={styles.emptyText}>
              {records.length === 0
                ? 'Add your first health record to start tracking your progress.'
                : 'Try searching using another date.'}
            </Text>

            {records.length === 0 ? (
              <TouchableOpacity
                style={styles.primaryButton}
                onPress={() =>
                  navigation.navigate('AddEditRecord')
                }>
                <Text style={styles.primaryButtonText}>
                  + Add Record
                </Text>
              </TouchableOpacity>
            ) : null}
          </View>
        ) : (
          <View style={styles.recordsContainer}>
            <Text style={styles.resultCount}>
              {filteredRecords.length}{' '}
              {filteredRecords.length === 1
                ? 'record'
                : 'records'}
            </Text>

            {filteredRecords.map(record => (
              <View
                key={record.id}
                style={styles.recordCard}>

                <View style={styles.recordHeader}>
                  <View>
                    <Text style={styles.dateText}>
                      {formatDate(record.date)}
                    </Text>

                    <Text style={styles.dateSubtext}>
                      {record.date}
                    </Text>
                  </View>
                </View>

                <View style={styles.statsRow}>
                  <View style={styles.statItem}>
                    <Text style={styles.statIcon}>
                      🚶
                    </Text>

                    <Text style={styles.statValue}>
                      {record.steps.toLocaleString()}
                    </Text>

                    <Text style={styles.statLabel}>
                      Steps
                    </Text>
                  </View>

                  <View style={styles.statItem}>
                    <Text style={styles.statIcon}>
                      🔥
                    </Text>

                    <Text style={styles.statValue}>
                      {record.calories}
                    </Text>

                    <Text style={styles.statLabel}>
                      kcal
                    </Text>
                  </View>

                  <View style={styles.statItem}>
                    <Text style={styles.statIcon}>
                      💧
                    </Text>

                    <Text style={styles.statValue}>
                      {record.water}
                    </Text>

                    <Text style={styles.statLabel}>
                      ml
                    </Text>
                  </View>
                </View>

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
                    <Text style={styles.editButtonText}>
                      Edit
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.deleteButton}
                    onPress={() =>
                      handleDelete(record.id!)
                    }>
                    <Text
                      style={styles.deleteButtonText}>
                      Delete
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        )}
      </ScrollView>

      <TouchableOpacity
        style={styles.floatingButton}
        onPress={() =>
          navigation.navigate('AddEditRecord')
        }>
        <Text style={styles.floatingButtonText}>
          +
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F9FC',
  },

  content: {
    padding: 24,
    paddingBottom: 100,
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

  searchContainer: {
    marginTop: 24,
    padding: 16,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    elevation: 2,
  },

  searchLabel: {
    marginBottom: 8,
    fontSize: 14,
    fontWeight: '700',
    color: '#374151',
  },

  searchInput: {
    height: 48,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 12,
    color: '#111827',
    backgroundColor: '#FFFFFF',
    fontSize: 15,
  },

  clearButton: {
    alignSelf: 'flex-end',
    marginTop: 8,
  },

  clearButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#2563EB',
  },

  recordsContainer: {
    marginTop: 20,
  },

  resultCount: {
    marginBottom: 10,
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
  },

  recordCard: {
    marginBottom: 16,
    padding: 18,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    elevation: 3,
  },

  recordHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  dateText: {
    fontSize: 19,
    fontWeight: '800',
    color: '#111827',
  },

  dateSubtext: {
    marginTop: 3,
    fontSize: 12,
    color: '#9CA3AF',
  },

  statsRow: {
    flexDirection: 'row',
    marginTop: 20,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },

  statItem: {
    flex: 1,
    alignItems: 'center',
  },

  statIcon: {
    fontSize: 22,
  },

  statValue: {
    marginTop: 5,
    fontSize: 17,
    fontWeight: '800',
    color: '#111827',
  },

  statLabel: {
    marginTop: 2,
    fontSize: 11,
    color: '#6B7280',
  },

  actions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 18,
  },

  editButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#2563EB',
    alignItems: 'center',
  },

  editButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2563EB',
  },

  deleteButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    backgroundColor: '#FEF2F2',
    alignItems: 'center',
  },

  deleteButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#DC2626',
  },

  emptyCard: {
    marginTop: 24,
    padding: 28,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    elevation: 3,
  },

  emptyIcon: {
    fontSize: 42,
  },

  emptyTitle: {
    marginTop: 15,
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
  },

  emptyText: {
    marginTop: 8,
    fontSize: 14,
    lineHeight: 21,
    color: '#6B7280',
    textAlign: 'center',
  },

  primaryButton: {
    marginTop: 22,
    paddingHorizontal: 28,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: '#2563EB',
  },

  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },

  floatingButton: {
    position: 'absolute',
    right: 24,
    bottom: 24,
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#2563EB',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
  },

  floatingButtonText: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: '400',
    lineHeight: 32,
  },
});

export default HealthRecordsScreen;