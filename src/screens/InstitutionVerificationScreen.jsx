// import React, { useRef, useEffect } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   Dimensions,
//   TouchableOpacity,
//   Animated,
//   PanResponder,
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import { useNavigation, useRoute } from '@react-navigation/native';

// const { width } = Dimensions.get('window');

// const TOTAL_SCREENS = 5;
// const CURRENT_INDEX = 1;

// export default function InstitutionVerificationScreen() {
//   const navigation = useNavigation();
//   const route = useRoute();

//   const { selectedSchool } = route.params || {};

//   const scaleAnim = useRef(new Animated.Value(0.94)).current;

//   useEffect(() => {
//     Animated.spring(scaleAnim, {
//       toValue: 1,
//       friction: 6,
//       useNativeDriver: true,
//     }).start();
//   }, []);

//   const panResponder = useRef(
//     PanResponder.create({
//       onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dx) > 30,
//       onPanResponderRelease: (_, g) => {
//         if (g.dx < -50) {
//           navigation.navigate('PhoneOtp');
//         }
//       },
//     })
//   ).current;

//   return (
//     <LinearGradient
//       {...panResponder.panHandlers}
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

//       <Animated.View
//         style={[styles.card, { transform: [{ scale: scaleAnim }] }]}
//       >
//         <View style={styles.institutionIcon}>
//           <Text style={styles.institutionText}>INST</Text>
//           <View style={styles.columns}>
//             <View style={styles.column} />
//             <View style={styles.column} />
//             <View style={styles.column} />
//           </View>
//         </View>

//         <Text style={styles.schoolName}>
//           Verified by {selectedSchool || 'Your Institution'}
//         </Text>

//         <View style={styles.badge}>
//           <View style={styles.checkCircle}>
//             <Text style={styles.checkText}>✓</Text>
//           </View>
//           <Text style={styles.badgeText}>Verified Institution</Text>
//         </View>

//         <Text style={styles.subText}>
//           This institution is officially registered and verified.
//         </Text>

//         <TouchableOpacity
//           activeOpacity={0.9}
//           onPress={() => navigation.navigate('PhoneOtp')}
//         >
//           <LinearGradient
//             colors={['#FF6A00', '#FF8C1A']}
//             style={styles.button}
//           >
//             <Text style={styles.buttonText}>Continue</Text>
//           </LinearGradient>
//         </TouchableOpacity>
//       </Animated.View>
//     </LinearGradient>
//   );
// }

// const CARD_WIDTH = width * 0.86;

// const styles = StyleSheet.create({
//   container: { flex: 1, alignItems: 'center', justifyContent: 'center' },

//   progressContainer: {
//     position: 'absolute',
//     top: 14,
//     left: 16,
//     right: 16,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//   },

//   progressBar: {
//     height: 4,
//     width: (width - 48) / TOTAL_SCREENS,
//     borderRadius: 2,
//   },

//   card: {
//     width: CARD_WIDTH,
//     backgroundColor: '#FFF6EC',
//     borderRadius: 20,
//     paddingVertical: 34,
//     paddingHorizontal: 26,
//     alignItems: 'center',
//     elevation: 8,
//   },

//   institutionIcon: {
//     width: 90,
//     height: 90,
//     borderRadius: 45,
//     backgroundColor: '#FFF',
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginBottom: 22,
//   },

//   institutionText: {
//     fontSize: 14,
//     fontWeight: '700',
//     color: '#FF6A00',
//     marginBottom: 6,
//   },

//   columns: { flexDirection: 'row' },

//   column: {
//     width: 6,
//     height: 18,
//     backgroundColor: '#FF6A00',
//     borderRadius: 3,
//     marginHorizontal: 2,
//   },

//   schoolName: {
//     fontSize: 18,
//     fontWeight: '600',
//     color: '#7A3A00',
//     textAlign: 'center',
//     marginBottom: 14,
//   },

//   badge: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#FFE2C4',
//     paddingVertical: 8,
//     paddingHorizontal: 14,
//     borderRadius: 20,
//     marginBottom: 12,
//   },

//   checkCircle: {
//     width: 18,
//     height: 18,
//     borderRadius: 9,
//     backgroundColor: '#FF6A00',
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginRight: 8,
//   },

//   checkText: { color: '#FFF', fontSize: 12, fontWeight: '700' },

//   badgeText: { fontSize: 13, fontWeight: '600', color: '#FF6A00' },

//   subText: {
//     fontSize: 12,
//     color: '#8A5A2B',
//     textAlign: 'center',
//     marginBottom: 28,
//   },

//   button: {
//     width: CARD_WIDTH - 48,
//     height: 50,
//     borderRadius: 14,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   buttonText: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: '#FFF',
//   },
// });

















// import React, { useRef, useEffect, useState } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   Dimensions,
//   TouchableOpacity,
//   Animated,
//   PanResponder,
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import { useNavigation, useRoute } from '@react-navigation/native';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// const { width } = Dimensions.get('window');

// const TOTAL_SCREENS = 5;
// const CURRENT_INDEX = 1;

// export default function InstitutionVerificationScreen() {
//   const navigation = useNavigation();
//   const route = useRoute();

//   // Route params se bhi lo (instant)
//   const { school_name: routeSchoolName } = route.params || {};

//   // Storage se bhi lo (permanent fallback)
//   const [schoolName, setSchoolName] = useState(routeSchoolName || '');

//   const scaleAnim = useRef(new Animated.Value(0.94)).current;

//   useEffect(() => {
//     Animated.spring(scaleAnim, {
//       toValue: 1,
//       friction: 6,
//       useNativeDriver: true,
//     }).start();
//   }, []);

//   // Load from AsyncStorage (safe backup)
//   useEffect(() => {
//     const loadSchool = async () => {
//       const storedName = await AsyncStorage.getItem('school_name');
//       if (storedName) {
//         setSchoolName(storedName);
//       }
//     };
//     loadSchool();
//   }, []);

//   const panResponder = useRef(
//     PanResponder.create({
//       onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dx) > 30,
//       onPanResponderRelease: (_, g) => {
//         if (g.dx < -50) {
//           navigation.navigate('PhoneOtp');
//         }
//       },
//     })
//   ).current;

//   return (
//     <LinearGradient
//       {...panResponder.panHandlers}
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

//       <Animated.View
//         style={[styles.card, { transform: [{ scale: scaleAnim }] }]}
//       >
//         <View style={styles.institutionIcon}>
//           <Text style={styles.institutionText}>INST</Text>
//           <View style={styles.columns}>
//             <View style={styles.column} />
//             <View style={styles.column} />
//             <View style={styles.column} />
//           </View>
//         </View>

//         <Text style={styles.schoolName}>
//           Verified by {schoolName || 'Your Institution'}
//         </Text>

//         <View style={styles.badge}>
//           <View style={styles.checkCircle}>
//             <Text style={styles.checkText}>✓</Text>
//           </View>
//           <Text style={styles.badgeText}>Verified Institution</Text>
//         </View>

//         <Text style={styles.subText}>
//           This institution is officially registered and verified.
//         </Text>

//         <TouchableOpacity
//           activeOpacity={0.9}
//           onPress={() => navigation.navigate('PhoneOtp')}
//         >
//           <LinearGradient
//             colors={['#FF6A00', '#FF8C1A']}
//             style={styles.button}
//           >
//             <Text style={styles.buttonText}>Continue</Text>
//           </LinearGradient>
//         </TouchableOpacity>
//       </Animated.View>
//     </LinearGradient>
//   );
// }

// const CARD_WIDTH = width * 0.86;

// const styles = StyleSheet.create({
//   container: { flex: 1, alignItems: 'center', justifyContent: 'center' },

//   progressContainer: {
//     position: 'absolute',
//     top: 14,
//     left: 16,
//     right: 16,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//   },

//   progressBar: {
//     height: 4,
//     width: (width - 48) / TOTAL_SCREENS,
//     borderRadius: 2,
//   },

//   card: {
//     width: CARD_WIDTH,
//     backgroundColor: '#FFF6EC',
//     borderRadius: 20,
//     paddingVertical: 34,
//     paddingHorizontal: 26,
//     alignItems: 'center',
//     elevation: 8,
//   },

//   institutionIcon: {
//     width: 90,
//     height: 90,
//     borderRadius: 45,
//     backgroundColor: '#FFF',
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginBottom: 22,
//   },

//   institutionText: {
//     fontSize: 14,
//     fontWeight: '700',
//     color: '#FF6A00',
//     marginBottom: 6,
//   },

//   columns: { flexDirection: 'row' },

//   column: {
//     width: 6,
//     height: 18,
//     backgroundColor: '#FF6A00',
//     borderRadius: 3,
//     marginHorizontal: 2,
//   },

//   schoolName: {
//     fontSize: 18,
//     fontWeight: '600',
//     color: '#7A3A00',
//     textAlign: 'center',
//     marginBottom: 14,
//   },

//   badge: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#FFE2C4',
//     paddingVertical: 8,
//     paddingHorizontal: 14,
//     borderRadius: 20,
//     marginBottom: 12,
//   },

//   checkCircle: {
//     width: 18,
//     height: 18,
//     borderRadius: 9,
//     backgroundColor: '#FF6A00',
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginRight: 8,
//   },

//   checkText: { color: '#FFF', fontSize: 12, fontWeight: '700' },

//   badgeText: { fontSize: 13, fontWeight: '600', color: '#FF6A00' },

//   subText: {
//     fontSize: 12,
//     color: '#8A5A2B',
//     textAlign: 'center',
//     marginBottom: 28,
//   },

//   button: {
//     width: CARD_WIDTH - 48,
//     height: 50,
//     borderRadius: 14,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   buttonText: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: '#FFF',
//   },
// });


import React, { useRef, useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  Animated,
  PanResponder,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation, useRoute } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width } = Dimensions.get('window');

const TOTAL_SCREENS = 5;
const CURRENT_INDEX = 1;

export default function InstitutionVerificationScreen() {
  const navigation = useNavigation();
  const route = useRoute();

  // 🔥 GET ALL PARAMS (IMPORTANT)
  const {
    school_id,
    school_code,
    school_name: routeSchoolName,
  } = route.params || {};

  const [schoolName, setSchoolName] = useState(routeSchoolName || '');

  const scaleAnim = useRef(new Animated.Value(0.94)).current;

  // Card animation
  useEffect(() => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 6,
      useNativeDriver: true,
    }).start();
  }, []);

  // 🔥 STORAGE FALLBACK (ONLY IF ROUTE EMPTY)
  useEffect(() => {
    const loadSchool = async () => {
      if (!routeSchoolName) {
        const storedName = await AsyncStorage.getItem('school_name');
        if (storedName) {
          setSchoolName(storedName);
        }
      }
    };
    loadSchool();
  }, []);

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dx) > 30,
      onPanResponderRelease: (_, g) => {
        if (g.dx < -50) {
          navigation.navigate('PhoneOtp', {
            school_id,
            school_code,
            school_name: schoolName,
          });
        }
      },
    })
  ).current;

  return (
    <LinearGradient
      {...panResponder.panHandlers}
      colors={['#FFE5CC', '#FFB366', '#FF8C1A']}
      style={styles.container}
    >
      {/* Progress Bar */}
      <View style={styles.progressContainer}>
        {Array.from({ length: TOTAL_SCREENS }).map((_, index) => (
          <View
            key={index}
            style={[
              styles.progressBar,
              {
                backgroundColor:
                  index <= CURRENT_INDEX ? '#FF6A00' : '#f9f8f6',
              },
            ]}
          />
        ))}
      </View>

      <Animated.View
        style={[styles.card, { transform: [{ scale: scaleAnim }] }]}
      >
        <View style={styles.institutionIcon}>
          <Text style={styles.institutionText}>INST</Text>
          <View style={styles.columns}>
            <View style={styles.column} />
            <View style={styles.column} />
            <View style={styles.column} />
          </View>
        </View>

        {/* 👇 ONLY NAME SHOW, ID/CODE HIDDEN */}
        <Text style={styles.schoolName}>
          Verified by {schoolName || 'Your Institution'}
        </Text>

        <View style={styles.badge}>
          <View style={styles.checkCircle}>
            <Text style={styles.checkText}>✓</Text>
          </View>
          <Text style={styles.badgeText}>Verified Institution</Text>
        </View>

        <Text style={styles.subText}>
          This institution is officially registered and verified.
        </Text>

        {/* CONTINUE BUTTON */}
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() =>
            navigation.navigate('PhoneOtp', {
              school_id,
              school_code,
              school_name: schoolName,
            })
          }
        >
          <LinearGradient
            colors={['#FF6A00', '#FF8C1A']}
            style={styles.button}
          >
            <Text style={styles.buttonText}>Continue</Text>
          </LinearGradient>
        </TouchableOpacity>
      </Animated.View>
    </LinearGradient>
  );
}

const CARD_WIDTH = width * 0.86;

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },

  progressContainer: {
    position: 'absolute',
    top: 14,
    left: 16,
    right: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  progressBar: {
    height: 4,
    width: (width - 48) / TOTAL_SCREENS,
    borderRadius: 2,
  },

  card: {
    width: CARD_WIDTH,
    backgroundColor: '#FFF6EC',
    borderRadius: 20,
    paddingVertical: 34,
    paddingHorizontal: 26,
    alignItems: 'center',
    elevation: 8,
  },

  institutionIcon: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#FFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 22,
  },

  institutionText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FF6A00',
    marginBottom: 6,
  },

  columns: { flexDirection: 'row' },

  column: {
    width: 6,
    height: 18,
    backgroundColor: '#FF6A00',
    borderRadius: 3,
    marginHorizontal: 2,
  },

  schoolName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#7A3A00',
    textAlign: 'center',
    marginBottom: 14,
  },

  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFE2C4',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    marginBottom: 12,
  },

  checkCircle: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#FF6A00',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },

  checkText: { color: '#FFF', fontSize: 12, fontWeight: '700' },

  badgeText: { fontSize: 13, fontWeight: '600', color: '#FF6A00' },

  subText: {
    fontSize: 12,
    color: '#8A5A2B',
    textAlign: 'center',
    marginBottom: 28,
  },

  button: {
    width: CARD_WIDTH - 48,
    height: 50,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },

  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFF',
  },
});
