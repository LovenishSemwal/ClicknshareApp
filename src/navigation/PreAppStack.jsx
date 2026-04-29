// import React from 'react';
// import { createNativeStackNavigator } from '@react-navigation/native-stack';

// import SplashScreen from '../screens/SplashScreen';
// import InstitutionVerificationScreen from '../screens/InstitutionVerificationScreen';
// import PhoneOtpScreen from "../screens/PhoneOtpScreen"
// import FaceOnboarding from "../screens/FaceOnboardingScreen"
// import AIProcessing from "../screens/AIProcessingScreen"


// const Stack = createNativeStackNavigator();

// export default function PreAppStack() {
//   return (
//     <Stack.Navigator screenOptions={{ headerShown: false }}>
//       <Stack.Screen name="Splash" component={SplashScreen} />
//       <Stack.Screen name="InstitutionVerification" component={InstitutionVerificationScreen} />
//       <Stack.Screen name="PhoneOtp" component={PhoneOtpScreen}/>
//       <Stack.Screen name="FaceOnboarding" component={FaceOnboarding}/>
//       <Stack.Screen name="AIProcessing" component={AIProcessing} />
      
//     </Stack.Navigator>
//   );
// }

import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ScreenWrapper from "../../components/ScreenWrapper"

import SplashScreen from '../screens/SplashScreen';
import InstitutionVerificationScreen from '../screens/InstitutionVerificationScreen';
import PhoneOtpScreen from "../screens/PhoneOtpScreen";
import FaceOnboarding from "../screens/FaceOnboardingScreen";
import AIProcessing from "../screens/AIProcessingScreen";

const Stack = createNativeStackNavigator();

export default function PreAppStack() {
  return (
    <ScreenWrapper top backgroundColor="#FFE5CC">
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="InstitutionVerification" component={InstitutionVerificationScreen} />
        <Stack.Screen name="PhoneOtp" component={PhoneOtpScreen} />
        <Stack.Screen name="FaceOnboarding" component={FaceOnboarding} />
        <Stack.Screen name="AIProcessing" component={AIProcessing} />
      </Stack.Navigator>
    </ScreenWrapper>
  );
}
