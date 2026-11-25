import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import DashboardScreen from '../screens/Dashboard/DashboardScreen';
import HealthRecordsScreen from '../screens/HealthRecords/HealthRecordsScreen';
import AddEditRecordScreen from '../screens/AddEditRecord/AddEditRecordScreen';

export type RootStackParamList = {
  Dashboard: undefined;
  HealthRecords: undefined;
  AddEditRecord: {
    recordId?: number;
  };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName="Dashboard"
      screenOptions={{
        headerShown: false,
      }}>
      <Stack.Screen
        name="Dashboard"
        component={DashboardScreen}
      />

      <Stack.Screen
        name="HealthRecords"
        component={HealthRecordsScreen}
      />

      <Stack.Screen
        name="AddEditRecord"
        component={AddEditRecordScreen}
      />
    </Stack.Navigator>
  );
};

export default AppNavigator;