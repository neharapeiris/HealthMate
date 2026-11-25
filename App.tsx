import React from 'react';
import {NavigationContainer} from '@react-navigation/native';

import AppNavigator from './src/navigation/AppNavigator';
import {HealthProvider} from './src/context/HealthContext';

function App() {
  return (
    <HealthProvider>
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    </HealthProvider>
  );
}

export default App;