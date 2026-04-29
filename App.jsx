import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import PreAppStack from './src/navigation/PreAppStack';
import MainAppStack from './src/navigation/MainAppStack';

const RootStack = createNativeStackNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <RootStack.Navigator screenOptions={{ headerShown: false }}>
          
          {/* Pre App Flow */}
          <RootStack.Screen
            name="PreApp"
            component={PreAppStack}
          />

          {/* Main App Flow */}
          <RootStack.Screen
            name="MainApp"
            component={MainAppStack}
          />

        </RootStack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
