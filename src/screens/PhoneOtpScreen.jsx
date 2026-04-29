// import React, { useState, useRef } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   Dimensions,
//   TextInput,
//   TouchableOpacity,
//   KeyboardAvoidingView,
//   Platform,
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import { useNavigation } from '@react-navigation/native';

// const { width } = Dimensions.get('window');
// const CARD_WIDTH = width * 0.88;
// const OTP_LENGTH = 6;

// /* ✅ Progress bar constants (ADDED ONLY) */
// const TOTAL_SCREENS = 5;
// const CURRENT_INDEX = 2; // Phone OTP screen

// export default function PhoneOtpScreen() {
//   const navigation = useNavigation();

//   const [phone, setPhone] = useState('');
//   const [otp, setOtp] = useState(Array(OTP_LENGTH).fill(''));
//   const otpRefs = useRef([]);
//   const [admissionNumber, setAdmissionNumber] = useState('');

//   const isAdmissionValid = admissionNumber.length >= 3;
//   const isPhoneValid = phone.length === 10;
//   const isOtpValid = otp.every(d => d !== '');
//   const isCtaEnabled = isPhoneValid && isOtpValid;

//   const handleOtpChange = (value, index) => {
//     if (/^\d?$/.test(value)) {
//       const newOtp = [...otp];
//       newOtp[index] = value;
//       setOtp(newOtp);

//       if (value && index < OTP_LENGTH - 1) {
//         otpRefs.current[index + 1].focus();
//       }
//     }
//   };

//   return (
//     <LinearGradient
//       colors={['#FFE5CC', '#FFB366', '#FF8C1A']}
//       style={styles.container}
//     >
//       {/* ✅ Top Progress Bar (ADDED ONLY) */}
//       <View style={styles.progressContainer}>
//         {Array.from({ length: TOTAL_SCREENS }).map((_, index) => (
//           <View
//             key={index}
//             style={[
//               styles.progressBar,
//               {
//                 backgroundColor:
//                   index <= CURRENT_INDEX ? '#FF6A00' : '#f9f8f6',
//               },
//             ]}
//           />
//         ))}
//       </View>

//       <KeyboardAvoidingView
//         behavior={Platform.OS === 'ios' ? 'padding' : undefined}
//         style={{ flex: 1, justifyContent: 'center' }}
//       >
//         <View style={styles.card}>
//           {/* Header */}
//           <Text style={styles.title}>Secure Login</Text>
//           <Text style={styles.subtitle}>
//             Verify your phone number to continue
//           </Text>

//           {/* Admission Number Input */}
//           <View style={styles.inputWrapper}>
//             <Text style={styles.label}>Admission Number</Text>
//             <TextInput
//               value={admissionNumber}
//               onChangeText={setAdmissionNumber}
//               placeholder="Enter your admission number"
//               placeholderTextColor="#C49A6C"
//               style={styles.input}
//             />
//           </View>


//           {/* Phone Input */}
//           <View style={styles.inputWrapper}>
//             <Text style={styles.label}>Phone Number</Text>
//             <TextInput
//               value={phone}
//               onChangeText={setPhone}
//               keyboardType="number-pad"
//               maxLength={10}
//               placeholder="Enter 10-digit number"
//               placeholderTextColor="#C49A6C"
//               style={styles.input}
//             />
//           </View>

//           {/* OTP Section */}
//           <View style={styles.otpSection}>
//             <Text style={styles.label}>Enter OTP</Text>
//             <View style={styles.otpRow}>
//               {otp.map((digit, index) => (
//                 <TextInput
//                   key={index}
//                   ref={ref => (otpRefs.current[index] = ref)}
//                   value={digit}
//                   onChangeText={val => handleOtpChange(val, index)}
//                   keyboardType="number-pad"
//                   maxLength={1}
//                   style={styles.otpBox}
//                 />
//               ))}
//             </View>
//           </View>

//           {/* Privacy Note */}
//           <Text style={styles.privacyText}>
//             Your phone number is used only for verification and will not be shared.
//           </Text>

//           {/* CTA */}
//           <TouchableOpacity
//             activeOpacity={0.85}
//             disabled={!isCtaEnabled}
//             onPress={() => navigation.navigate('FaceOnboarding')}
//           >
//             <LinearGradient
//               colors={
//                 isCtaEnabled
//                   ? ['#FF6A00', '#FF8C1A']
//                   : ['#F1C7A1', '#F1C7A1']
//               }
//               style={styles.button}
//             >
//               <Text style={styles.buttonText}>Verify & Continue</Text>
//             </LinearGradient>
//           </TouchableOpacity>
//         </View>
//       </KeyboardAvoidingView>
//     </LinearGradient>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },

//   /* ✅ Progress bar styles (ADDED ONLY) */
//   progressContainer: {
//     position: 'absolute',
//     top: 14,
//     left: 16,
//     right: 16,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     zIndex: 10,
//   },

//   progressBar: {
//     height: 4,
//     width: (width - 48) / TOTAL_SCREENS,
//     borderRadius: 2,
//   },

//   card: {
//     width: CARD_WIDTH,
//     alignSelf: 'center',
//     backgroundColor: '#FFF6EC',
//     borderRadius: 22,
//     paddingVertical: 32,
//     paddingHorizontal: 26,

//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 10 },
//     shadowOpacity: 0.12,
//     shadowRadius: 18,
//     elevation: 8,
//   },

//   title: {
//     fontSize: 22,
//     fontWeight: '700',
//     color: '#7A3A00',
//     textAlign: 'center',
//     marginBottom: 6,
//   },

//   subtitle: {
//     fontSize: 13,
//     color: '#8A5A2B',
//     textAlign: 'center',
//     marginBottom: 26,
//     opacity: 0.85,
//   },

//   label: {
//     fontSize: 13,
//     fontWeight: '600',
//     color: '#7A3A00',
//     marginBottom: 6,
//   },

//   inputWrapper: {
//     marginBottom: 22,
//   },

//   input: {
//     height: 48,
//     borderRadius: 12,
//     backgroundColor: '#FFF',
//     paddingHorizontal: 14,
//     fontSize: 15,
//     color: '#7A3A00',
//   },

//   otpSection: {
//     marginBottom: 18,
//   },

//   otpRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginTop: 8,
//   },

//   otpBox: {
//     width: 44,
//     height: 48,
//     borderRadius: 10,
//     backgroundColor: '#FFF',
//     textAlign: 'center',
//     fontSize: 16,
//     fontWeight: '600',
//     color: '#FF6A00',
//   },

//   privacyText: {
//     fontSize: 11,
//     color: '#8A5A2B',
//     textAlign: 'center',
//     marginBottom: 26,
//     opacity: 0.7,
//     paddingHorizontal: 10,
//   },

//   button: {
//     height: 50,
//     borderRadius: 14,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   buttonText: {
//     color: '#FFF',
//     fontSize: 16,
//     fontWeight: '600',
//     letterSpacing: 0.4,
//   },
// });















// import React, { useState, useRef, useEffect } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   Dimensions,
//   TextInput,
//   TouchableOpacity,
//   KeyboardAvoidingView,
//   Platform,
//   Alert,
//   ActivityIndicator,
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import { useNavigation } from '@react-navigation/native';
// import axios from 'axios';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// const { width } = Dimensions.get('window');
// const CARD_WIDTH = width * 0.88;
// const OTP_LENGTH = 6;

// const TOTAL_SCREENS = 5;
// const CURRENT_INDEX = 2;

// const API_BASE = 'http://localhost:5000/api';

// export default function PhoneOtpScreen() {
//   const navigation = useNavigation();

//   const [phone, setPhone] = useState('');
//   const [otp, setOtp] = useState(Array(OTP_LENGTH).fill(''));
//   const [admissionNumber, setAdmissionNumber] = useState('');
//   const [schoolId, setSchoolId] = useState(null);
//   const [loading, setLoading] = useState(false);

//   const otpRefs = useRef([]);

//   // LOAD SCHOOL ID FROM STORAGE (FIXED)
//   useEffect(() => {
//     const loadSchool = async () => {
//       const id = await AsyncStorage.getItem('school_id');
//       if (id) {
//         setSchoolId(parseInt(id)); // 🔥 IMPORTANT FIX
//       }
//     };
//     loadSchool();
//   }, []);

//   const isPhoneValid = phone.length === 10;
//   const isOtpValid = otp.every(d => d !== '');
//   const isAdmissionValid = admissionNumber.length >= 2;
//   const isCtaEnabled = isPhoneValid && isOtpValid && isAdmissionValid;

//   const handleOtpChange = (value, index) => {
//     if (/^\d?$/.test(value)) {
//       const newOtp = [...otp];
//       newOtp[index] = value;
//       setOtp(newOtp);

//       if (value && index < OTP_LENGTH - 1) {
//         otpRefs.current[index + 1].focus();
//       }
//     }
//   };

//   // STEP 1: REQUEST OTP
//   const requestOtp = async () => {
//     if (!schoolId) {
//       Alert.alert('Error', 'School not selected. Please restart app.');
//       return;
//     }

//     if (!admissionNumber || !phone) {
//       Alert.alert('Error', 'Enter admission number and phone first');
//       return;
//     }

//     try {
//       setLoading(true);

//       console.log("Sending OTP request:", {
//         school_id: schoolId,
//         stu_admission_no: admissionNumber,
//         stu_phone: phone
//       });

//       const res = await axios.post(`${API_BASE}/student-login/request-otp`, {
//         school_id: schoolId,
//         stu_admission_no: admissionNumber,
//         stu_phone: phone,
//       });

//       // Auto-fill test OTP
//       if (res?.data?.otp) {
//         const otpDigits = res.data.otp.split('');
//         setOtp(otpDigits);
//       }

//       Alert.alert('OTP Sent', 'Test OTP is 123456');

//     } catch (err) {
//       console.log("OTP ERROR:", err?.response?.data);
//       Alert.alert('Error', err?.response?.data?.message || 'OTP request failed');
//     } finally {
//       setLoading(false);
//     }
//   };

//   // STEP 2: VERIFY OTP
//   const verifyOtp = async () => {
//     const otpCode = otp.join('');

//     try {
//       setLoading(true);

//       const res = await axios.post(`${API_BASE}/student-login/verify-otp`, {
//         school_id: schoolId,
//         stu_admission_no: admissionNumber,
//         otp: otpCode,
//       });

//       const studentId = res?.data?.student_id;

//       await AsyncStorage.setItem('student_id', studentId.toString());

//       Alert.alert('Success', 'Login successful');

//       navigation.navigate('FaceOnboarding');

//     } catch (err) {
//       Alert.alert('Error', err?.response?.data?.message || 'OTP verification failed');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <LinearGradient colors={['#FFE5CC', '#FFB366', '#FF8C1A']} style={styles.container}>
//       <View style={styles.progressContainer}>
//         {Array.from({ length: TOTAL_SCREENS }).map((_, index) => (
//           <View
//             key={index}
//             style={[
//               styles.progressBar,
//               { backgroundColor: index <= CURRENT_INDEX ? '#FF6A00' : '#f9f8f6' },
//             ]}
//           />
//         ))}
//       </View>

//       <KeyboardAvoidingView
//         behavior={Platform.OS === 'ios' ? 'padding' : undefined}
//         style={{ flex: 1, justifyContent: 'center' }}
//       >
//         <View style={styles.card}>
//           <Text style={styles.title}>Secure Login</Text>
//           <Text style={styles.subtitle}>Verify your phone number to continue</Text>

//           <View style={styles.inputWrapper}>
//             <Text style={styles.label}>Admission Number</Text>
//             <TextInput
//               value={admissionNumber}
//               onChangeText={setAdmissionNumber}
//               placeholder="Enter your admission number"
//               placeholderTextColor="#C49A6C"
//               style={styles.input}
//             />
//           </View>

//           <View style={styles.inputWrapper}>
//             <Text style={styles.label}>Phone Number</Text>
//             <TextInput
//               value={phone}
//               onChangeText={setPhone}
//               keyboardType="number-pad"
//               maxLength={10}
//               placeholder="Enter 10-digit number"
//               placeholderTextColor="#C49A6C"
//               style={styles.input}
//             />
//           </View>

//           <TouchableOpacity
//             activeOpacity={0.85}
//             onPress={requestOtp}
//             style={{ marginBottom: 20 }}
//           >
//             <LinearGradient colors={['#FFA24D', '#FF8C1A']} style={styles.button}>
//               {loading ? (
//                 <ActivityIndicator color="#fff" />
//               ) : (
//                 <Text style={styles.buttonText}>Request OTP</Text>
//               )}
//             </LinearGradient>
//           </TouchableOpacity>

//           <View style={styles.otpSection}>
//             <Text style={styles.label}>Enter OTP</Text>
//             <View style={styles.otpRow}>
//               {otp.map((digit, index) => (
//                 <TextInput
//                   key={index}
//                   ref={ref => (otpRefs.current[index] = ref)}
//                   value={digit}
//                   onChangeText={val => handleOtpChange(val, index)}
//                   keyboardType="number-pad"
//                   maxLength={1}
//                   style={styles.otpBox}
//                 />
//               ))}
//             </View>
//           </View>

//           <Text style={styles.privacyText}>
//             Your phone number is used only for verification and will not be shared.
//           </Text>

//           <TouchableOpacity
//             activeOpacity={0.85}
//             disabled={!isCtaEnabled || loading}
//             onPress={verifyOtp}
//           >
//             <LinearGradient
//               colors={
//                 isCtaEnabled ? ['#FF6A00', '#FF8C1A'] : ['#F1C7A1', '#F1C7A1']
//               }
//               style={styles.button}
//             >
//               {loading ? (
//                 <ActivityIndicator color="#fff" />
//               ) : (
//                 <Text style={styles.buttonText}>Verify & Continue</Text>
//               )}
//             </LinearGradient>
//           </TouchableOpacity>
//         </View>
//       </KeyboardAvoidingView>
//     </LinearGradient>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1 },

//   progressContainer: {
//     position: 'absolute',
//     top: 14,
//     left: 16,
//     right: 16,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     zIndex: 10,
//   },

//   progressBar: {
//     height: 4,
//     width: (width - 48) / TOTAL_SCREENS,
//     borderRadius: 2,
//   },

//   card: {
//     width: CARD_WIDTH,
//     alignSelf: 'center',
//     backgroundColor: '#FFF6EC',
//     borderRadius: 22,
//     paddingVertical: 32,
//     paddingHorizontal: 26,
//     elevation: 8,
//   },

//   title: {
//     fontSize: 22,
//     fontWeight: '700',
//     color: '#7A3A00',
//     textAlign: 'center',
//     marginBottom: 6,
//   },

//   subtitle: {
//     fontSize: 13,
//     color: '#8A5A2B',
//     textAlign: 'center',
//     marginBottom: 26,
//   },

//   label: {
//     fontSize: 13,
//     fontWeight: '600',
//     color: '#7A3A00',
//     marginBottom: 6,
//   },

//   inputWrapper: { marginBottom: 22 },

//   input: {
//     height: 48,
//     borderRadius: 12,
//     backgroundColor: '#FFF',
//     paddingHorizontal: 14,
//     fontSize: 15,
//     color: '#7A3A00',
//   },

//   otpSection: { marginBottom: 18 },

//   otpRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginTop: 8,
//   },

//   otpBox: {
//     width: 44,
//     height: 48,
//     borderRadius: 10,
//     backgroundColor: '#FFF',
//     textAlign: 'center',
//     fontSize: 16,
//     fontWeight: '600',
//     color: '#FF6A00',
//   },

//   privacyText: {
//     fontSize: 11,
//     color: '#8A5A2B',
//     textAlign: 'center',
//     marginBottom: 26,
//   },

//   button: {
//     height: 50,
//     borderRadius: 14,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   buttonText: {
//     color: '#FFF',
//     fontSize: 16,
//     fontWeight: '600',
//   },
// });












import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ActivityIndicator,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation, useRoute } from '@react-navigation/native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.88;
const OTP_LENGTH = 6;

const TOTAL_SCREENS = 5;
const CURRENT_INDEX = 2;

const API_BASE = 'http://localhost:5000/api';

export default function PhoneOtpScreen() {
  const navigation = useNavigation();
  const route = useRoute();

  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState(Array(OTP_LENGTH).fill(''));
  const [admissionNumber, setAdmissionNumber] = useState('');
  const [schoolId, setSchoolId] = useState(null);
  const [loading, setLoading] = useState(false);

  const otpRefs = useRef([]);

  // 🔥 LOAD SCHOOL ID (ROUTE FIRST → STORAGE BACKUP)
  useEffect(() => {
    const loadSchool = async () => {
      const routeId = route.params?.school_id;

      if (routeId) {
        setSchoolId(routeId);
        return;
      }

      const storedId = await AsyncStorage.getItem('school_id');
      if (storedId) {
        setSchoolId(parseInt(storedId));
      }
    };

    loadSchool();
  }, []);

  const isPhoneValid = phone.length === 10;
  const isOtpValid = otp.every(d => d !== '');
  const isAdmissionValid = admissionNumber.length >= 2;
  const isCtaEnabled = isPhoneValid && isOtpValid && isAdmissionValid;

  const handleOtpChange = (value, index) => {
    if (/^\d?$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      if (value && index < OTP_LENGTH - 1) {
        otpRefs.current[index + 1].focus();
      }
    }
  };

  // STEP 1: REQUEST OTP
  const requestOtp = async () => {
    if (!schoolId) {
      Alert.alert('Error', 'School not selected. Please restart app.');
      return;
    }

    if (!admissionNumber || !phone) {
      Alert.alert('Error', 'Enter admission number and phone first');
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(`${API_BASE}/student-login/request-otp`, {
        school_id: schoolId,
        stu_admission_no: admissionNumber,
        stu_phone: phone,
      });

      if (res?.data?.otp) {
        const otpDigits = res.data.otp.split('');
        setOtp(otpDigits);
      }

      Alert.alert('OTP Sent', 'Test OTP is 123456');
    } catch (err) {
      Alert.alert(
        'Error',
        err?.response?.data?.message || 'OTP request failed'
      );
    } finally {
      setLoading(false);
    }
  };
  // const verifyOtp = async () => {
  //   const otpCode = otp.join('');

  //   try {
  //     setLoading(true);

  //     const res = await axios.post(`${API_BASE}/student-login/verify-otp`, {
  //       school_id: schoolId,
  //       stu_admission_no: admissionNumber,
  //       otp: otpCode,
  //     });

  //     const studentId = res?.data?.student_id;

  //     if (studentId) {
  //       await AsyncStorage.setItem('student_id', studentId.toString());

  //       // ✅ Check karo face already enrolled hai ya nahi
  //       const enrollCheck = await axios.get(`${API_BASE}/face/check/${studentId}`);

  //       if (enrollCheck.data.enrolled) {
  //         // ✅ Already enrolled → seedha app mein
  //         navigation.replace('MainApp');
  //       } else {
  //         // 🆕 First time → Face onboarding
  //         navigation.navigate('FaceOnboarding');
  //       }
  //     }

  //   } catch (err) {
  //     Alert.alert(
  //       'Error',
  //       err?.response?.data?.message || 'OTP verification failed'
  //     );
  //   } finally {
  //     setLoading(false);
  //   }
  // };
  const verifyOtp = async () => {
    const otpCode = otp.join('');

    try {
      setLoading(true);

      const res = await axios.post(`${API_BASE}/student-login/verify-otp`, {
        school_id: schoolId,
        stu_admission_no: admissionNumber,
        otp: otpCode,
      });

      const token = res?.data?.token;

      if (!token) {
        Alert.alert('Error', 'Token not received');
        return;
      }

      //  SAVE TOKEN
      await AsyncStorage.setItem('student_token', token);

      //  GET PROFILE USING TOKEN
      const profileRes = await axios.get(`${API_BASE}/students/me/profile`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const studentId = profileRes?.data?.student_id;

      if (studentId) {
        await AsyncStorage.setItem('student_id', studentId.toString());
      }

      // ✅ CHECK FACE ENROLLMENT
      const enrollCheck = await axios.get(
        `${API_BASE}/face/check/${studentId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (enrollCheck.data.enrolled) {
        navigation.replace('MainApp');
      } else {
        navigation.navigate('FaceOnboarding');
      }

    } catch (err) {
      Alert.alert(
        'Error',
        err?.response?.data?.message || 'OTP verification failed'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient colors={['#FFE5CC', '#FFB366', '#FF8C1A']} style={styles.container}>
      <View style={styles.progressContainer}>
        {Array.from({ length: TOTAL_SCREENS }).map((_, index) => (
          <View
            key={index}
            style={[
              styles.progressBar,
              { backgroundColor: index <= CURRENT_INDEX ? '#FF6A00' : '#f9f8f6' },
            ]}
          />
        ))}
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1, justifyContent: 'center' }}
      >
        <View style={styles.card}>
          <Text style={styles.title}>Secure Login</Text>
          <Text style={styles.subtitle}>Verify your phone number to continue</Text>

          <View style={styles.inputWrapper}>
            <Text style={styles.label}>Admission Number</Text>
            <TextInput
              value={admissionNumber}
              onChangeText={setAdmissionNumber}
              placeholder="Enter your admission number"
              placeholderTextColor="#C49A6C"
              style={styles.input}
            />
          </View>

          <View style={styles.inputWrapper}>
            <Text style={styles.label}>Phone Number</Text>
            <TextInput
              value={phone}
              onChangeText={setPhone}
              keyboardType="number-pad"
              maxLength={10}
              placeholder="Enter 10-digit number"
              placeholderTextColor="#C49A6C"
              style={styles.input}
            />
          </View>

          <TouchableOpacity
            activeOpacity={0.85}
            onPress={requestOtp}
            style={{ marginBottom: 20 }}
          >
            <LinearGradient colors={['#FFA24D', '#FF8C1A']} style={styles.button}>
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.buttonText}>Request OTP</Text>
              )}
            </LinearGradient>
          </TouchableOpacity>

          <View style={styles.otpSection}>
            <Text style={styles.label}>Enter OTP</Text>
            <View style={styles.otpRow}>
              {otp.map((digit, index) => (
                <TextInput
                  key={index}
                  ref={ref => (otpRefs.current[index] = ref)}
                  value={digit}
                  onChangeText={val => handleOtpChange(val, index)}
                  keyboardType="number-pad"
                  maxLength={1}
                  style={styles.otpBox}
                />
              ))}
            </View>
          </View>

          <Text style={styles.privacyText}>
            Your phone number is used only for verification and will not be shared.
          </Text>

          <TouchableOpacity
            activeOpacity={0.85}
            disabled={!isCtaEnabled || loading}
            onPress={verifyOtp}
          >
            <LinearGradient
              colors={
                isCtaEnabled ? ['#FF6A00', '#FF8C1A'] : ['#F1C7A1', '#F1C7A1']
              }
              style={styles.button}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.buttonText}>Verify & Continue</Text>
              )}
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}
//style sheet remain same 

const styles = StyleSheet.create({
  container: { flex: 1 },

  progressContainer: {
    position: 'absolute',
    top: 14,
    left: 16,
    right: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    zIndex: 10,
  },

  progressBar: {
    height: 4,
    width: (width - 48) / TOTAL_SCREENS,
    borderRadius: 2,
  },

  card: {
    width: CARD_WIDTH,
    alignSelf: 'center',
    backgroundColor: '#FFF6EC',
    borderRadius: 22,
    paddingVertical: 32,
    paddingHorizontal: 26,
    elevation: 8,
  },

  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#7A3A00',
    textAlign: 'center',
    marginBottom: 6,
  },

  subtitle: {
    fontSize: 13,
    color: '#8A5A2B',
    textAlign: 'center',
    marginBottom: 26,
  },

  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#7A3A00',
    marginBottom: 6,
  },

  inputWrapper: { marginBottom: 22 },

  input: {
    height: 48,
    borderRadius: 12,
    backgroundColor: '#FFF',
    paddingHorizontal: 14,
    fontSize: 15,
    color: '#7A3A00',
  },

  otpSection: { marginBottom: 18 },

  otpRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },

  otpBox: {
    width: 44,
    height: 48,
    borderRadius: 10,
    backgroundColor: '#FFF',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
    color: '#FF6A00',
  },

  privacyText: {
    fontSize: 11,
    color: '#8A5A2B',
    textAlign: 'center',
    marginBottom: 26,
  },

  button: {
    height: 50,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },

  buttonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
