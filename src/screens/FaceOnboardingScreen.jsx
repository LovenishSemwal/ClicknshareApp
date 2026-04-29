// import React, { useState, useRef, useEffect } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   Dimensions,
//   TouchableOpacity,
//   Alert,
//   Image,
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import { useNavigation } from '@react-navigation/native';
// import { Camera, useCameraDevice, useCameraPermission } from 'react-native-vision-camera';

// const { width } = Dimensions.get('window');
// const CAMERA_SIZE = width * 0.72;

// const TOTAL_SCREENS = 5;
// const CURRENT_INDEX = 3;

// export default function FaceOnboardingScreen() {
//   const navigation = useNavigation();

//   const [consent, setConsent] = useState(false);
//   const [imageUri, setImageUri] = useState(null);
//   const [faceDetected, setFaceDetected] = useState(false);

//   const cameraRef = useRef(null);
//   const device = useCameraDevice('front');
//   const { hasPermission, requestPermission } = useCameraPermission();

//   useEffect(() => {
//     if (!hasPermission) {
//       requestPermission();
//     }
//   }, [hasPermission, requestPermission]);

//   const capturePhoto = async () => {
//     if (!consent) {
//       Alert.alert('Consent Required', 'Please agree before creating your Face ID.');
//       return;
//     }

//     if (!hasPermission || !device || !cameraRef.current) {
//       Alert.alert('Camera Error', 'Unable to access camera');
//       return;
//     }

//     try {
//       const photo = await cameraRef.current.takePhoto({
//         qualityPrioritization: 'balanced',
//         quality: 0.85,
//         skipMetadata: true,
//       });

//       setImageUri(`file://${photo.path}`);
//       // Optional: here you can add face detection on the captured photo if needed
//     } catch (error) {
//       Alert.alert('Capture Error', error?.message || 'Failed to take photo');
//     }
//   };

//   const goNext = () => {
//     if (!imageUri) {
//       Alert.alert('No photo', 'Please capture your face photo first.');
//       return;
//     }
//     navigation.navigate('AIProcessing');
//   };

//   // Show camera only if we have device & permission
//   const canShowCamera = !!device && hasPermission;

//   return (
//     <LinearGradient
//       colors={['#FFE5CC', '#FFB366', '#FF8C1A']}
//       style={styles.container}
//     >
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

//       <View style={styles.content}>
//         <TouchableOpacity
//           activeOpacity={0.9}
//           onPress={capturePhoto}
//           style={styles.cameraWrapper}
//           disabled={!!imageUri || !canShowCamera || !consent}
//         >
//           <View style={styles.cameraMask}>
//             {imageUri ? (
//               <Image source={{ uri: imageUri }} style={styles.previewImage} />
//             ) : canShowCamera ? (
//               <Camera
//                 ref={cameraRef}
//                 style={styles.previewImage}
//                 device={device}
//                 isActive={consent && !imageUri} // ← only really active when consented & no photo yet
//                 photo={true}
//                 // If you want live face detection overlay:
//                 // frameProcessor={yourFaceFrameProcessor}
//                 // frameProcessorFps={5}
//               />
//             ) : (
//               <Text style={styles.cameraText}>
//                 {hasPermission === false ? 'Camera permission denied' : 'Loading camera...'}
//               </Text>
//             )}
//           </View>

//           {!imageUri && canShowCamera && (
//             <View
//               style={[
//                 styles.faceOutline,
//                 { borderColor: faceDetected ? '#00FF00' : '#FF6A00' },
//               ]}
//             />
//           )}
//         </TouchableOpacity>

//         <Text style={styles.title}>Face Verification</Text>
//         <Text style={styles.description}>
//           We use your face photo only to help personalize your experience.{'\n'}
//           Your data is encrypted & never shared.
//         </Text>

//         <TouchableOpacity
//           activeOpacity={0.85}
//           onPress={() => setConsent(!consent)}
//           style={styles.consentRow}
//         >
//           <View style={[styles.checkbox, consent && styles.checkboxChecked]}>
//             {consent && <View style={styles.checkboxDot} />}
//           </View>
//           <Text style={styles.consentText}>I agree to create my Face ID</Text>
//         </TouchableOpacity>

//         <TouchableOpacity activeOpacity={0.85} onPress={goNext}>
//           <LinearGradient
//             colors={imageUri ? ['#FF6A00', '#FF8C1A'] : ['#F1C7A1', '#F1C7A1']}
//             style={styles.button}
//           >
//             <Text style={styles.buttonText}>Create My Face ID</Text>
//           </LinearGradient>
//         </TouchableOpacity>
//       </View>
//     </LinearGradient>
//   );
// }

// // styles remain the same (copy from your previous version)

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

//   content: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     paddingHorizontal: 24,
//   },

//   cameraWrapper: {
//     width: CAMERA_SIZE,
//     height: CAMERA_SIZE,
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginBottom: 28,
//   },

//   cameraMask: {
//     width: CAMERA_SIZE,
//     height: CAMERA_SIZE,
//     borderRadius: CAMERA_SIZE / 2,
//     backgroundColor: '#000',
//     overflow: 'hidden',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   previewImage: {
//     width: '100%',
//     height: '100%',
//   },

//   cameraText: {
//     color: '#FFF',
//     opacity: 0.7,
//     fontSize: 14,
//   },

//   faceOutline: {
//     position: 'absolute',
//     width: CAMERA_SIZE * 0.86,
//     height: CAMERA_SIZE * 0.86,
//     borderRadius: CAMERA_SIZE,
//     borderWidth: 3,
//     opacity: 0.85,
//   },

//   title: {
//     fontSize: 20,
//     fontWeight: '700',
//     color: '#7A3A00',
//     marginBottom: 8,
//   },

//   description: {
//     fontSize: 13,
//     color: '#8A5A2B',
//     textAlign: 'center',
//     marginBottom: 22,
//     opacity: 0.85,
//   },

//   consentRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 26,
//   },

//   checkbox: {
//     width: 20,
//     height: 20,
//     borderRadius: 6,
//     borderWidth: 2,
//     borderColor: '#FF6A00',
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginRight: 10,
//   },

//   checkboxChecked: {
//     backgroundColor: '#FF6A00',
//   },

//   checkboxDot: {
//     width: 8,
//     height: 8,
//     borderRadius: 4,
//     backgroundColor: '#FFF',
//   },

//   consentText: {
//     fontSize: 13,
//     color: '#7A3A00',
//   },

//   button: {
//     height: 50,
//     width: width * 0.75,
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







// import React, { useState, useRef, useEffect, useMemo } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   Dimensions,
//   TouchableOpacity,
//   Alert,
//   Image,
//   ActivityIndicator,
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import { useNavigation } from '@react-navigation/native';
// import { Camera, useCameraDevice, useCameraPermission } from 'react-native-vision-camera';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import axios from 'axios';

// const { width } = Dimensions.get('window');
// const CAMERA_SIZE = width * 0.72;
// const API_BASE = 'http://localhost:5000/api';

// export default function FaceOnboardingScreen() {
//   const navigation = useNavigation();

//   const [consent, setConsent] = useState(false);
//   const [imageUri, setImageUri] = useState(null);
//   const [loading, setLoading] = useState(false);

//   const cameraRef = useRef(null);
//   const device = useCameraDevice('front');
//   const { hasPermission, requestPermission } = useCameraPermission();

//   const isCameraActive = useMemo(
//     () => consent && !imageUri && !loading,
//     [consent, imageUri, loading]
//   );

//   useEffect(() => {
//     if (!hasPermission) requestPermission();
//   }, [hasPermission, requestPermission]);

//   const capturePhoto = async () => {
//     if (!consent) {
//       Alert.alert('Consent Required', 'Please agree before creating your Face ID.');
//       return;
//     }

//     if (!cameraRef.current || !isCameraActive) {
//       Alert.alert('Camera not ready');
//       return;
//     }

//     try {
//       const photo = await cameraRef.current.takePhoto({
//         qualityPrioritization: 'balanced',
//         skipMetadata: true,
//       });
//       setImageUri(`file://${photo.path}`);
//     } catch (err) {
//       Alert.alert('Capture failed', 'Please try again');
//     }
//   };

//   const enrollFace = async () => {
//     try {
//       setLoading(true);

//       const studentId = await AsyncStorage.getItem('student_id');
//       if (!studentId) {
//         Alert.alert('Error', 'Student not logged in');
//         return;
//       }

//       if (!imageUri) {
//         Alert.alert('No photo', 'Capture your face first');
//         return;
//       }

//       const formData = new FormData();
//       formData.append('student_id', studentId);
//       formData.append('face', {
//         uri: imageUri,
//         type: 'image/jpeg',
//         name: 'face.jpg',
//       });

//       await axios.post(`${API_BASE}/face/enroll`, formData, {
//         headers: { 'Content-Type': 'multipart/form-data' },
//       });

//       Alert.alert('Success', 'Face enrolled successfully');
//       navigation.replace('AIProcessing', { faceImage: imageUri });

//     } catch (err) {
//       Alert.alert(
//         'Error',
//         err?.response?.data?.error || 'Face enrollment failed'
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <LinearGradient colors={['#FFE5CC', '#FFB366', '#FF8C1A']} style={styles.container}>
//       <View style={styles.content}>

//         <TouchableOpacity
//           activeOpacity={0.9}
//           onPress={capturePhoto}
//           style={styles.cameraWrapper}
//           disabled={!isCameraActive}
//         >
//           <View style={styles.cameraMask}>
//             {imageUri ? (
//               <Image source={{ uri: imageUri }} style={styles.previewImage} />
//             ) : device && hasPermission ? (
//               <Camera
//                 ref={cameraRef}
//                 style={styles.previewImage}
//                 device={device}
//                 isActive={isCameraActive}
//                 photo
//               />
//             ) : (
//               <Text style={styles.cameraText}>Loading camera…</Text>
//             )}
//           </View>
//         </TouchableOpacity>

//         <Text style={styles.title}>Face Verification</Text>

//         <TouchableOpacity
//           style={styles.consentRow}
//           onPress={() => setConsent(v => !v)}
//           disabled={loading}
//         >
//           <View style={[styles.checkbox, consent && styles.checkboxChecked]} />
//           <Text style={styles.consentText}>I agree to create my Face ID</Text>
//         </TouchableOpacity>

//         <TouchableOpacity
//           activeOpacity={0.9}
//           onPress={enrollFace}
//           disabled={!imageUri || loading}
//         >
//           <LinearGradient
//             colors={imageUri ? ['#FF6A00', '#FF8C1A'] : ['#F1C7A1', '#F1C7A1']}
//             style={styles.button}
//           >
//             {loading ? (
//               <ActivityIndicator color="#fff" />
//             ) : (
//               <Text style={styles.buttonText}>Create My Face ID</Text>
//             )}
//           </LinearGradient>
//         </TouchableOpacity>

//       </View>
//     </LinearGradient>
//   );
// }
// const styles = StyleSheet.create({
//   container: { flex: 1 },
//   content: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 24 },
//   cameraWrapper: { width: CAMERA_SIZE, height: CAMERA_SIZE, marginBottom: 28 },
//   cameraMask: {
//     width: CAMERA_SIZE,
//     height: CAMERA_SIZE,
//     borderRadius: CAMERA_SIZE / 2,
//     backgroundColor: '#000',
//     overflow: 'hidden',
//   },
//   previewImage: { width: '100%', height: '100%' },
//   cameraText: { color: '#FFF', opacity: 0.7 },
//   title: { fontSize: 20, fontWeight: '700', color: '#7A3A00', marginBottom: 16 },
//   consentRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 26 },
//   checkbox: {
//     width: 20, height: 20, borderRadius: 6,
//     borderWidth: 2, borderColor: '#FF6A00', marginRight: 10,
//   },
//   checkboxChecked: { backgroundColor: '#FF6A00' },
//   consentText: { fontSize: 13, color: '#7A3A00' },
//   button: {
//     height: 50, width: width * 0.75,
//     borderRadius: 14, alignItems: 'center', justifyContent: 'center',
//   },
//   buttonText: { color: '#FFF', fontSize: 16, fontWeight: '600' },
// });







import React, { useState, useRef, useEffect, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  Alert,
  Image,
  ActivityIndicator,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { Camera, useCameraDevice, useCameraPermission } from 'react-native-vision-camera';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

const { width } = Dimensions.get('window');
const CAMERA_SIZE = width * 0.72;
const API_BASE = 'http://localhost:5000/api';

export default function FaceOnboardingScreen() {
  const navigation = useNavigation();

  const [consent, setConsent] = useState(false);
  const [imageUri, setImageUri] = useState(null);
  const [loading, setLoading] = useState(false);

  const cameraRef = useRef(null);
  const device = useCameraDevice('front');
  const { hasPermission, requestPermission } = useCameraPermission();

  const isCameraActive = useMemo(
    () => consent && !imageUri && !loading,
    [consent, imageUri, loading]
  );

  useEffect(() => {
    if (!hasPermission) requestPermission();
  }, [hasPermission, requestPermission]);

  const capturePhoto = async () => {
    if (!consent) {
      Alert.alert('Consent Required', 'Please agree before creating your Face ID.');
      return;
    }

    if (!cameraRef.current || !isCameraActive) {
      Alert.alert('Camera not ready');
      return;
    }

    try {
      const photo = await cameraRef.current.takePhoto({
        qualityPrioritization: 'balanced',
        skipMetadata: true,
      });
      setImageUri(`file://${photo.path}`);
    } catch (err) {
      Alert.alert('Capture failed', 'Please try again');
    }
  };

  const enrollFace = async () => {
    try {
      setLoading(true);

      const studentId = await AsyncStorage.getItem('student_id');
      if (!studentId) {
        Alert.alert('Error', 'Student not logged in');
        return;
      }

      if (!imageUri) {
        Alert.alert('No photo', 'Capture your face first');
        return;
      }

      const formData = new FormData();
      formData.append('student_id', studentId);
      formData.append('face', {
        uri: imageUri,
        type: 'image/jpeg',
        name: 'face.jpg',
      });

      const response = await axios.post(`${API_BASE}/face/enroll`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      if (response.data.success) {
        navigation.replace('AIProcessing', { faceImage: imageUri });
      } else {
        Alert.alert('Failed', response.data.message || 'No face detected');
      }

    } catch (err) {
      Alert.alert(
        'Error',
        err?.response?.data?.error || 'Face enrollment failed'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient colors={['#FFE5CC', '#FFB366', '#FF8C1A']} style={styles.container}>
      <View style={styles.content}>

        <TouchableOpacity
          activeOpacity={0.9}
          onPress={capturePhoto}
          style={styles.cameraWrapper}
          disabled={!isCameraActive}
        >
          <View style={styles.cameraMask}>
            {imageUri ? (
              <Image source={{ uri: imageUri }} style={styles.previewImage} />
            ) : device && hasPermission ? (
              <Camera
                ref={cameraRef}
                style={styles.previewImage}
                device={device}
                isActive={isCameraActive}
                photo
              />
            ) : (
              <Text style={styles.cameraText}>Loading camera…</Text>
            )}
          </View>
        </TouchableOpacity>

        <Text style={styles.title}>Face Verification</Text>

        <TouchableOpacity
          style={styles.consentRow}
          onPress={() => setConsent(v => !v)}
          disabled={loading}
        >
          <View style={[styles.checkbox, consent && styles.checkboxChecked]} />
          <Text style={styles.consentText}>I agree to create my Face ID</Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.9}
          onPress={enrollFace}
          disabled={!imageUri || loading}
        >
          <LinearGradient
            colors={imageUri ? ['#FF6A00', '#FF8C1A'] : ['#F1C7A1', '#F1C7A1']}
            style={styles.button}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>Create My Face ID</Text>
            )}
          </LinearGradient>
        </TouchableOpacity>

      </View>
    </LinearGradient>
  );
}
//stylesheet remain same

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 24 },
  cameraWrapper: { width: CAMERA_SIZE, height: CAMERA_SIZE, marginBottom: 28 },
  cameraMask: {
    width: CAMERA_SIZE,
    height: CAMERA_SIZE,
    borderRadius: CAMERA_SIZE / 2,
    backgroundColor: '#000',
    overflow: 'hidden',
  },
  previewImage: { width: '100%', height: '100%' },
  cameraText: { color: '#FFF', opacity: 0.7 },
  title: { fontSize: 20, fontWeight: '700', color: '#7A3A00', marginBottom: 16 },
  consentRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 26 },
  checkbox: {
    width: 20, height: 20, borderRadius: 6,
    borderWidth: 2, borderColor: '#FF6A00', marginRight: 10,
  },
  checkboxChecked: { backgroundColor: '#FF6A00' },
  consentText: { fontSize: 13, color: '#7A3A00' },
  button: {
    height: 50, width: width * 0.75,
    borderRadius: 14, alignItems: 'center', justifyContent: 'center',
  },
  buttonText: { color: '#FFF', fontSize: 16, fontWeight: '600' },
});