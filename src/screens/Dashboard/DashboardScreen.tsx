import React, {useMemo} from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import {useHealthRecords} from '../../hooks/useHealthRecords';

const getToday = (): string => {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
};

const formatDate = (date: string): string => {
  const [year, month, day] = date.split('-');

  return `${day}/${month}/${year}`;
};

const formatNumber = (value: number): string => {
  return value.toLocaleString();
};

const getGreeting = (): string => {
  const hour = new Date().getHours();

  if (hour < 12) {
    return 'Good morning';
  }

  if (hour < 18) {
    return 'Good afternoon';
  }

  return 'Good evening';
};

const DashboardScreen = ({navigation}: any) => {
  const {records, loading} = useHealthRecords();

  const today = getToday();

  const todayRecord = useMemo(() => {
    return records.find(record => record.date === today);
  }, [records, today]);

  const recentRecords = useMemo(() => {
    return records.slice(0, 3);
  }, [records]);

  const stepsProgress = todayRecord
    ? Math.min(todayRecord.steps / 10000, 1)
    : 0;

  const waterProgress = todayRecord
    ? Math.min(todayRecord.water / 3000, 1)
    : 0;

  const caloriesProgress = todayRecord
    ? Math.min(todayRecord.calories / 2000, 1)
    : 0;

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading your health data...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>{getGreeting()} 👋</Text>

            <Text style={styles.title}>HealthMate</Text>

            <Text style={styles.subtitle}>
              Keep track of your health every day.
            </Text>
          </View>

          <View style={styles.dateBadge}>
            <Text style={styles.dateBadgeText}>
              {formatDate(today)}
            </Text>
          </View>
        </View>

        {/* Today's Summary */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Today's Activity</Text>

          {todayRecord && (
            <Text style={styles.recordAvailable}>Recorded</Text>
          )}
        </View>

        {todayRecord ? (
          <>
            {/* Summary Cards */}
            <View style={styles.statsRow}>
              <View style={styles.statCard}>
                <View style={styles.iconCircle}>
                  <Text style={styles.icon}>👟</Text>
                </View>

                <Text style={styles.statValue}>
                  {formatNumber(todayRecord.steps)}
                </Text>

                <Text style={styles.statLabel}>Steps</Text>
              </View>

              <View style={styles.statCard}>
                <View style={styles.iconCircle}>
                  <Text style={styles.icon}>🔥</Text>
                </View>

                <Text style={styles.statValue}>
                  {formatNumber(todayRecord.calories)}
                </Text>

                <Text style={styles.statLabel}>Calories</Text>
              </View>

              <View style={styles.statCard}>
                <View style={styles.iconCircle}>
                  <Text style={styles.icon}>💧</Text>
                </View>

                <Text style={styles.statValue}>
                  {formatNumber(todayRecord.water)}
                </Text>

                <Text style={styles.statLabel}>Water (ml)</Text>
              </View>
            </View>

            {/* Progress */}
            <View style={styles.progressCard}>
              <Text style={styles.progressTitle}>
                Today's Progress
              </Text>

              <View style={styles.progressItem}>
                <View style={styles.progressHeader}>
                  <Text style={styles.progressLabel}>Steps</Text>

                  <Text style={styles.progressValue}>
                    {formatNumber(todayRecord.steps)} / 10,000
                  </Text>
                </View>

                <View style={styles.progressTrack}>
                  <View
                    style={[
                      styles.progressFill,
                      {width: `${stepsProgress * 100}%`},
                    ]}
                  />
                </View>
              </View>

              <View style={styles.progressItem}>
                <View style={styles.progressHeader}>
                  <Text style={styles.progressLabel}>Water</Text>

                  <Text style={styles.progressValue}>
                    {formatNumber(todayRecord.water)} / 3,000 ml
                  </Text>
                </View>

                <View style={styles.progressTrack}>
                  <View
                    style={[
                      styles.progressFill,
                      {width: `${waterProgress * 100}%`},
                    ]}
                  />
                </View>
              </View>

              <View style={styles.progressItem}>
                <View style={styles.progressHeader}>
                  <Text style={styles.progressLabel}>Calories</Text>

                  <Text style={styles.progressValue}>
                    {formatNumber(todayRecord.calories)} / 2,000 kcal
                  </Text>
                </View>

                <View style={styles.progressTrack}>
                  <View
                    style={[
                      styles.progressFill,
                      {width: `${caloriesProgress * 100}%`},
                    ]}
                  />
                </View>
              </View>
            </View>

            {/* Edit Today's Record */}
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={() =>
                navigation.navigate('AddEditRecord', {
                  recordId: todayRecord.id,
                })
              }>
              <Text style={styles.primaryButtonText}>
                Edit Today's Record
              </Text>
            </TouchableOpacity>
          </>
        ) : (
          /* Empty State */
          <View style={styles.emptyCard}>
            <Text style={styles.emptyIcon}>📊</Text>

            <Text style={styles.emptyTitle}>
              No record for today
            </Text>

            <Text style={styles.emptyText}>
              You haven't recorded today's health activities yet.
            </Text>

            <TouchableOpacity
              style={styles.primaryButton}
              onPress={() =>
                navigation.navigate('AddEditRecord')
              }>
              <Text style={styles.primaryButtonText}>
                + Add Today's Record
              </Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Recent Activity */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>

          <TouchableOpacity
            onPress={() => navigation.navigate('HealthRecords')}>
            <Text style={styles.viewAll}>View all</Text>
          </TouchableOpacity>
        </View>

        {recentRecords.length > 0 ? (
          <View style={styles.recentCard}>
            {recentRecords.map((record, index) => (
              <View
                key={record.id}
                style={[
                  styles.recentItem,
                  index === recentRecords.length - 1 &&
                    styles.lastRecentItem,
                ]}>
                <View style={styles.recentDate}>
                  <Text style={styles.recentDateText}>
                    {formatDate(record.date)}
                  </Text>

                  {record.date === today && (
                    <Text style={styles.todayLabel}>Today</Text>
                  )}
                </View>

                <View style={styles.recentStats}>
                  <Text style={styles.recentStat}>
                    👟 {formatNumber(record.steps)}
                  </Text>

                  <Text style={styles.recentStat}>
                    🔥 {formatNumber(record.calories)}
                  </Text>

                  <Text style={styles.recentStat}>
                    💧 {formatNumber(record.water)} ml
                  </Text>
                </View>
              </View>
            ))}
          </View>
        ) : (
          <View style={styles.noRecentCard}>
            <Text style={styles.noRecentText}>
              No health records available yet.
            </Text>
          </View>
        )}

      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F9FC',
  },

  content: {
    padding: 20,
    paddingBottom: 40,
  },

  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  loadingText: {
    fontSize: 15,
    color: '#6B7280',
  },

  header: {
    marginBottom: 28,
  },

  greeting: {
    fontSize: 15,
    fontWeight: '600',
    color: '#6B7280',
  },

  title: {
    marginTop: 4,
    fontSize: 32,
    fontWeight: '800',
    color: '#111827',
  },

  subtitle: {
    marginTop: 5,
    fontSize: 15,
    color: '#6B7280',
  },

  dateBadge: {
    alignSelf: 'flex-start',
    marginTop: 14,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: '#E8F0FE',
  },

  dateBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#2563EB',
  },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#111827',
  },

  recordAvailable: {
    fontSize: 12,
    fontWeight: '700',
    color: '#16A34A',
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },

  viewAll: {
    fontSize: 13,
    fontWeight: '700',
    color: '#2563EB',
  },

  statsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 16,
  },

  statCard: {
    flex: 1,
    minHeight: 145,
    padding: 13,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    elevation: 2,
  },

  iconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#F1F5F9',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },

  icon: {
    fontSize: 19,
  },

  statValue: {
    fontSize: 20,
    fontWeight: '800',
    color: '#111827',
  },

  statLabel: {
    marginTop: 4,
    fontSize: 12,
    fontWeight: '600',
    color: '#6B7280',
  },

  progressCard: {
    padding: 20,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    elevation: 2,
    marginBottom: 16,
  },

  progressTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 20,
  },

  progressItem: {
    marginBottom: 17,
  },

  progressItemLast: {
    marginBottom: 0,
  },

  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },

  progressLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#374151',
  },

  progressValue: {
    fontSize: 12,
    color: '#6B7280',
  },

  progressTrack: {
    height: 9,
    borderRadius: 10,
    backgroundColor: '#E5E7EB',
    overflow: 'hidden',
  },

  progressFill: {
    height: '100%',
    borderRadius: 10,
    backgroundColor: '#2563EB',
  },

  primaryButton: {
    width: '100%',
    minHeight: 52,
    borderRadius: 14,
    backgroundColor: '#2563EB',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 28,
  },

  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },

  emptyCard: {
    padding: 25,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    elevation: 2,
    marginBottom: 28,
  },

  emptyIcon: {
    fontSize: 42,
    marginBottom: 12,
  },

  emptyTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: '#111827',
  },

  emptyText: {
    marginTop: 8,
    marginBottom: 20,
    textAlign: 'center',
    fontSize: 14,
    lineHeight: 21,
    color: '#6B7280',
  },

  recentCard: {
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 18,
    elevation: 2,
    marginBottom: 16,
  },

  recentItem: {
    paddingVertical: 17,
    borderBottomWidth: 1,
    borderBottomColor: '#EEF0F4',
  },

  lastRecentItem: {
    borderBottomWidth: 0,
  },

  recentDate: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },

  recentDateText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#111827',
  },

  todayLabel: {
    marginLeft: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
    backgroundColor: '#E8F0FE',
    fontSize: 10,
    fontWeight: '800',
    color: '#2563EB',
  },

  recentStats: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },

  recentStat: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '600',
  },

  noRecentCard: {
    padding: 22,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    marginBottom: 16,
    alignItems: 'center',
  },

  noRecentText: {
    fontSize: 14,
    color: '#6B7280',
  },

  secondaryButton: {
    minHeight: 50,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#2563EB',
    justifyContent: 'center',
    alignItems: 'center',
  },

  secondaryButtonText: {
    fontSize: 15,
    fontWeight: '800',
    color: '#2563EB',
  },
});

export default DashboardScreen;