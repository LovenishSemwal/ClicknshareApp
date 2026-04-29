// import React, { useEffect, useState } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   Dimensions,
//   TouchableOpacity,
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import LottieView from 'lottie-react-native';

// const { width } = Dimensions.get('window');

// /* Progress bar */
// const TOTAL_SCREENS = 5;
// const CURRENT_INDEX = 4;

// export default function AIProcessingScreen({ navigation }) {
//   const [textIndex, setTextIndex] = useState(0);
//   const [showButton, setShowButton] = useState(false);

//   const texts = [
//     'Scanning recent events…',
//     'Matching your moments…',
//   ];

//   // Text switching (UI only)
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setTextIndex(prev => (prev + 1) % texts.length);
//     }, 2200);

//     return () => clearInterval(interval);
//   }, []);

//   // After time → show button (NO navigation here)
//   useEffect(() => {
//     const timeout = setTimeout(() => {
//       setShowButton(true);
//     }, 4500);

//     return () => clearTimeout(timeout);
//   }, []);

//   const goToMainApp = () => {
//     navigation.replace('MainApp');
//   };

//   return (
//     <LinearGradient
//       colors={['#FFE5CC', '#FFB366', '#FF8C1A']}
//       style={styles.container}
//     >
//       {/* Progress Bar */}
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

//       <LottieView
//         source={require('../../assets/ai-processing.json')}
//         autoPlay
//         loop
//         style={styles.animation}
//       />

//       <Text style={styles.text}>
//         {texts[textIndex]}
//       </Text>

//       {showButton && (
//         <TouchableOpacity
//           activeOpacity={0.85}
//           onPress={goToMainApp}
//           style={styles.button}
//         >
//           <Text style={styles.buttonText}>
//             Your matches found
//           </Text>
//         </TouchableOpacity>
//       )}
//     </LinearGradient>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   /* Progress bar styles (same as Screen 4) */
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

//   animation: {
//     width: width * 0.7,
//     height: width * 0.7,
//     marginBottom: 24,
//   },

//   text: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: '#7A3A00',
//     opacity: 0.9,
//     marginBottom: 24,
//   },

//   button: {
//     marginTop: 8,
//     backgroundColor: '#FF6A00',
//     paddingHorizontal: 28,
//     paddingVertical: 14,
//     borderRadius: 16,
//   },

//   buttonText: {
//     color: '#FFF',
//     fontSize: 15,
//     fontWeight: '600',
//   },
// });








// import React, { useEffect, useState } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   Dimensions,
//   TouchableOpacity,
//   Alert,
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import LottieView from 'lottie-react-native';
// import axios from 'axios';

// const { width } = Dimensions.get('window');
// const API_BASE = 'http://localhost:5000/api';

// export default function AIProcessingScreen({ route, navigation }) {
//   const { faceImage } = route.params;

//   const [loading, setLoading] = useState(true);
//   const [matchFound, setMatchFound] = useState(false);
//   const [textIndex, setTextIndex] = useState(0);

//   const texts = ['Scanning recent events…', 'Matching your moments…'];

//   useEffect(() => {
//     const t = setInterval(() => {
//       setTextIndex(i => (i + 1) % texts.length);
//     }, 2000);
//     return () => clearInterval(t);
//   }, []);

//   useEffect(() => {
//     identifyFace();
//   }, []);

//   const identifyFace = async () => {
//     try {
//       const formData = new FormData();
//       formData.append('face', {
//         uri: faceImage,
//         type: 'image/jpeg',
//         name: 'scan.jpg',
//       });

//       const res = await axios.post(`${API_BASE}/face/identify`, formData, {
//         headers: { 'Content-Type': 'multipart/form-data' },
//       });

//       if (res.data?.success) {
//         setMatchFound(true);
//       } else {
//         Alert.alert('No Match', 'Face not recognized');
//       }
//     } catch (err) {
//       Alert.alert('Error', 'Face identification failed');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <LinearGradient colors={['#FFE5CC', '#FFB366', '#FF8C1A']} style={styles.container}>
//       <LottieView
//         source={require('../../assets/ai-processing.json')}
//         autoPlay
//         loop
//         style={styles.animation}
//       />

//       <Text style={styles.text}>{texts[textIndex]}</Text>

//       {!loading && matchFound && (
//         <TouchableOpacity
//           activeOpacity={0.85}
//           onPress={() => navigation.replace('MainApp')}
//           style={styles.button}
//         >
//           <Text style={styles.buttonText}>Your matches found</Text>
//         </TouchableOpacity>
//       )}
//     </LinearGradient>
//   );
// }
// const styles = StyleSheet.create({
//   container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
//   animation: { width: width * 0.7, height: width * 0.7, marginBottom: 24 },
//   text: { fontSize: 16, fontWeight: '600', color: '#7A3A00', marginBottom: 24 },
//   button: {
//     backgroundColor: '#FF6A00',
//     paddingHorizontal: 28,
//     paddingVertical: 14,
//     borderRadius: 16,
//   },
//   buttonText: { color: '#FFF', fontSize: 15, fontWeight: '600' },
// });




import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import LottieView from 'lottie-react-native';

const { width } = Dimensions.get('window');

export default function AIProcessingScreen({ route, navigation }) {
  const { faceImage } = route.params;

  const [textIndex, setTextIndex] = useState(0);

  const texts = [
    'Face enrolled successfully! ✅',
    'Finding your photos...',
    'This may take a few minutes ⏳'
  ];

  useEffect(() => {
    const t = setInterval(() => {
      setTextIndex(i => (i + 1) % texts.length);
    }, 2500);
    return () => clearInterval(t);
  }, []);

  return (
    <LinearGradient colors={['#FFE5CC', '#FFB366', '#FF8C1A']} style={styles.container}>
      <LottieView
        source={require('../../assets/ai-processing.json')}
        autoPlay
        loop
        style={styles.animation}
      />

      <Text style={styles.text}>{texts[textIndex]}</Text>

      <TouchableOpacity
        activeOpacity={0.85}
        onPress={() => navigation.replace('MainApp')}
        style={styles.button}
      >
        <Text style={styles.buttonText}>Continue to App</Text>
      </TouchableOpacity>

      <Text style={styles.hint}>
        Photos will continue matching in background 🔄
      </Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24 },
  animation: { width: width * 0.7, height: width * 0.7, marginBottom: 24 },
  text: { 
    fontSize: 16, 
    fontWeight: '600', 
    color: '#7A3A00', 
    marginBottom: 32, 
    textAlign: 'center',
    paddingHorizontal: 20
  },
  button: {
    backgroundColor: '#FF6A00',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 16,
    marginBottom: 16,
  },
  buttonText: { color: '#FFF', fontSize: 16, fontWeight: '600' },
  hint: { 
    fontSize: 13, 
    color: '#7A3A00', 
    opacity: 0.7, 
    marginTop: 12,
    textAlign: 'center'
  }
});