import React, {useMemo} from 'react';
import {
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import {styles} from './DashboardScreen.styles';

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

export default DashboardScreen;