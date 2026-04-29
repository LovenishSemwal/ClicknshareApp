// import React from 'react';
// import { View, StyleSheet } from 'react-native';
// import { createNativeStackNavigator } from '@react-navigation/native-stack';
// import BottomNavbar from '../../components/BottomNavbar';
// import HomeDashboardScreen from "../screens/HomeDashboardScreen"
// import MomentsGridScreen from "../screens/MomentsGridScreen"



// const Stack = createNativeStackNavigator();

// export default function MainAppStack() {
//   return (
//     <View style={styles.container}>
//       <Stack.Navigator screenOptions={{ headerShown: false }}>
//         <Stack.Screen name="HomeDashboard" component={HomeDashboardScreen} />
//         <Stack.Screen name="MomentsGrid" component={MomentsGridScreen} />

//       </Stack.Navigator>

//       <BottomNavbar />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
// });



import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeDashboardScreen from '../screens/HomeDashboardScreen';
import MomentsGridScreen from '../screens/MomentsGridScreen';
import PhotoPreviewScreen from '../screens/PhotoPreviewScreen';
import LiveEventScreen from "../screens/LiveEventScreen"
import RecordedEventsScreen from "../screens/RecordedEventsScreen"
import ProfileScreen from "../screens/ProfileScreen"
import PrivacyScreen from "../screens/PrivacyScreen"
import DeleteConfirmationScreen from "../screens/DeleteConfirmationScreen"
import SchoolDashboardScreen from "../SchoolScreens/SchoolDashboardScreen"
import HomeworkScreen from "../SchoolScreens/HomeworkScreen"
import AttendanceScreen from "../SchoolScreens/AttendanceScreen"
import FeeStatusScreen from "../SchoolScreens/FeeStatusScreen"
import ResultScreen from "../SchoolScreens/ResultScreen"
import ReportCardScreen from "../SchoolScreens/ReportCardScreen"


const Stack = createNativeStackNavigator();

export default function MainAppStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HomeDashboard" component={HomeDashboardScreen} />
      <Stack.Screen name="MomentsGrid" component={MomentsGridScreen} />
      <Stack.Screen name="PhotoPreview" component={PhotoPreviewScreen} />
      <Stack.Screen name="LiveEvent" component={LiveEventScreen} />
      <Stack.Screen name="RecordedEvents" component={RecordedEventsScreen} />
      <Stack.Screen name="Profile" component={ProfileScreen} />
      <Stack.Screen name="Privacy" component={PrivacyScreen} />
      <Stack.Screen name="DeleteConfirmation" component={DeleteConfirmationScreen} />
      <Stack.Screen name="SchoolDashboard" component={SchoolDashboardScreen} />
      <Stack.Screen name="Homework" component={HomeworkScreen} />
      <Stack.Screen name="Attendance" component={AttendanceScreen} />
      <Stack.Screen name="FeeStatus" component={FeeStatusScreen} />
      <Stack.Screen name="Result" component={ResultScreen} />
      <Stack.Screen name="ReportCard" component={ReportCardScreen} />
      
      
      
    </Stack.Navigator>
  );
}
