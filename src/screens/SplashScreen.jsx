// import React, { useEffect, useRef, useState } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   Image,
//   ActivityIndicator,
//   Dimensions,
//   Animated,
//   PanResponder,
//   TextInput,
//   TouchableOpacity,
//   FlatList,
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import { useNavigation } from '@react-navigation/native';

// const { width } = Dimensions.get('window');
// const TOTAL_SCREENS = 5;
// const CURRENT_INDEX = 0;

// const RING_SIZE = width * 0.72;
// const LOGO_SIZE = width * 0.32;

// export default function SplashScreen() {
//   const navigation = useNavigation();

//   const rotateAnim = useRef(new Animated.Value(0)).current;

//   const [query, setQuery] = useState('');
//   const [showList, setShowList] = useState(false);

//   useEffect(() => {
//     const animation = Animated.loop(
//       Animated.timing(rotateAnim, {
//         toValue: 1,
//         duration: 3000,
//         useNativeDriver: true,
//       })
//     );

//     animation.start();
//     return () => animation.stop();
//   }, []);

//   const schools = [
//     'Delhi Public School',
//     'St. Mary Convent School',
//     'Kendriya Vidyalaya',
//     'Doon International School',
//     'Army Public School',
//   ];

//   const filteredSchools = schools.filter(s =>
//     s.toLowerCase().includes(query.toLowerCase())
//   );

//   const panResponder = useRef(
//     PanResponder.create({
//       onMoveShouldSetPanResponder: (_, gesture) =>
//         Math.abs(gesture.dx) > 30,
//       onPanResponderRelease: (_, gesture) => {
//         if (gesture.dx < -50) {
//           navigation.navigate('InstitutionVerification');
//         }
//       },
//     })
//   ).current;

//   const rotate = rotateAnim.interpolate({
//     inputRange: [0, 1],
//     outputRange: ['0deg', '360deg'],
//   });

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

//       {/* Search */}
//       <View style={styles.searchWrapper}>
//         <View style={styles.searchBox}>
//           <Text style={styles.searchIcon}>🔍</Text>

//           <TextInput
//             placeholder="Search your school..."
//             placeholderTextColor="#B36A2E"
//             value={query}
//             onChangeText={(text) => {
//               setQuery(text);
//               setShowList(true);
//             }}
//             style={styles.searchInput}
//           />
//         </View>

//         {showList && query.length > 0 && (
//           <View style={styles.dropdown}>
//             <FlatList
//               keyboardShouldPersistTaps="handled"
//               data={filteredSchools}
//               keyExtractor={(item, index) => index.toString()}
//               renderItem={({ item }) => (
//                 <TouchableOpacity
//                   style={styles.schoolItem}
//                   onPress={() => {
//                     setQuery(item);
//                     setShowList(false);

//                     navigation.navigate('InstitutionVerification', {
//                       selectedSchool: item,
//                     });
//                   }}
//                 >
//                   <Text style={styles.schoolText}>{item}</Text>
//                 </TouchableOpacity>
//               )}
//             />
//           </View>
//         )}
//       </View>

//       {/* Glow Ring */}
//       <Animated.View
//         style={[styles.glowWrapper, { transform: [{ rotate }] }]}
//       >
//         <LinearGradient
//           colors={['#FF6A00', '#FF8C42', '#FF6A00']}
//           style={styles.glowRing}
//         />
//       </Animated.View>

//       <LinearGradient
//         colors={['#FFF1E0', '#FFE2C4']}
//         style={styles.innerCircle}
//       />

//       <Image
//         source={require('../../assets/logo.png')}
//         style={styles.logo}
//         resizeMode="contain"
//       />

//       <Text style={styles.tagline}>
//         Your Moments. Instantly Found.
//       </Text>

//       <ActivityIndicator color="#FF6A00" style={{ marginTop: 26 }} />
//     </LinearGradient>
//   );
// }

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

//   searchWrapper: {
//     position: 'absolute',
//     top: 46,
//     left: 16,
//     right: 16,
//     zIndex: 10,
//   },

//   searchBox: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: 'rgba(255,255,255,0.92)',
//     borderRadius: 14,
//     paddingHorizontal: 14,
//     height: 48,
//     elevation: 6,
//   },

//   searchIcon: { fontSize: 18, marginRight: 8 },
//   searchInput: { flex: 1, fontSize: 15, color: '#7A3A00' },

//   dropdown: {
//     marginTop: 8,
//     backgroundColor: '#FFF',
//     borderRadius: 14,
//     maxHeight: 180,
//     overflow: 'hidden',
//     elevation: 8,
//   },

//   schoolItem: {
//     paddingVertical: 12,
//     paddingHorizontal: 16,
//     borderBottomWidth: 0.5,
//     borderColor: '#F0E0D0',
//   },

//   schoolText: { fontSize: 14, color: '#5A2A00' },

//   glowWrapper: { position: 'absolute' },

//   glowRing: {
//     width: RING_SIZE,
//     height: RING_SIZE,
//     borderRadius: RING_SIZE / 2,
//   },

//   innerCircle: {
//     position: 'absolute',
//     width: RING_SIZE * 0.86,
//     height: RING_SIZE * 0.86,
//     borderRadius: (RING_SIZE * 0.86) / 2,
//   },

//   logo: { width: LOGO_SIZE, height: LOGO_SIZE },
//   tagline: { marginTop: 36, fontSize: 15, color: '#7A3A00' },
// });


// import React, { useEffect, useRef, useState } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   Image,
//   ActivityIndicator,
//   Dimensions,
//   Animated,
//   PanResponder,
//   TextInput,
//   TouchableOpacity,
//   FlatList,
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import { useNavigation } from '@react-navigation/native';
// import axios from 'axios';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// const { width } = Dimensions.get('window');
// const TOTAL_SCREENS = 5;
// const CURRENT_INDEX = 0;

// const RING_SIZE = width * 0.72;
// const LOGO_SIZE = width * 0.32;

// export default function SplashScreen() {
//   const navigation = useNavigation();
//   const rotateAnim = useRef(new Animated.Value(0)).current;

//   const [query, setQuery] = useState('');
//   const [showList, setShowList] = useState(false);
//   const [schools, setSchools] = useState([]);
//   const [loadingSchools, setLoadingSchools] = useState(false);

//   useEffect(() => {
//     const animation = Animated.loop(
//       Animated.timing(rotateAnim, {
//         toValue: 1,
//         duration: 3000,
//         useNativeDriver: true,
//       })
//     );
//     animation.start();
//     return () => animation.stop();
//   }, []);

//   useEffect(() => {
//     fetchSchools();
//   }, []);

//   const fetchSchools = async () => {
//     try {
//       setLoadingSchools(true);

//       const res = await axios.get(
//         'http://localhost:5000/api/schools'
//       );

//       console.log("API RESPONSE:", res.data);

//       if (res?.data?.success && Array.isArray(res.data.data)) {
//         setSchools(res.data.data);
//       } else {
//         setSchools([]);
//       }
//     } catch (error) {
//       console.log('School fetch error:', error);
//       setSchools([]);
//     } finally {
//       setLoadingSchools(false);
//     }
//   };

//   // SAFE FILTER (prevents crashes + ensures dropdown works)
//   const filteredSchools =
//     query.length === 0
//       ? []
//       : schools.filter((s) =>
//           (s?.school_name || '')
//             .toLowerCase()
//             .includes(query.toLowerCase().trim())
//         );

//   const panResponder = useRef(
//     PanResponder.create({
//       onMoveShouldSetPanResponder: (_, gesture) =>
//         Math.abs(gesture.dx) > 30,
//       onPanResponderRelease: (_, gesture) => {
//         if (gesture.dx < -50) {
//           navigation.navigate('InstitutionVerification');
//         }
//       },
//     })
//   ).current;

//   const rotate = rotateAnim.interpolate({
//     inputRange: [0, 1],
//     outputRange: ['0deg', '360deg'],
//   });

//   const handleSelectSchool = async (item) => {
//     setQuery(item.school_name);
//     setShowList(false);

//     // Save globally
//     await AsyncStorage.setItem('school_id', item.school_id.toString());
//     await AsyncStorage.setItem('school_code', item.school_code || '');
//     await AsyncStorage.setItem('school_name', item.school_name || '');

//     // Send to next screen
//     navigation.navigate('InstitutionVerification', {
//       school_id: item.school_id,
//       school_code: item.school_code,
//       school_name: item.school_name,
//     });
//   };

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

//       {/* Search */}
//       <View style={styles.searchWrapper}>
//         <View style={styles.searchBox}>
//           <Text style={styles.searchIcon}>🔍</Text>

//           <TextInput
//             placeholder="Search your school..."
//             placeholderTextColor="#B36A2E"
//             value={query}
//             onChangeText={(text) => {
//               setQuery(text);
//               setShowList(true);
//             }}
//             style={styles.searchInput}
//           />
//         </View>

//         {showList && query.length > 0 && (
//           <View style={styles.dropdown}>
//             {loadingSchools ? (
//               <ActivityIndicator style={{ margin: 12 }} />
//             ) : (
//               <FlatList
//                 keyboardShouldPersistTaps="handled"
//                 data={filteredSchools}
//                 keyExtractor={(item) =>
//                   item.school_id.toString()
//                 }
//                 renderItem={({ item }) => (
//                   <TouchableOpacity
//                     style={styles.schoolItem}
//                     onPress={() => handleSelectSchool(item)}
//                   >
//                     <Text style={styles.schoolText}>
//                       {item.school_name}
//                     </Text>
//                   </TouchableOpacity>
//                 )}
//               />
//             )}
//           </View>
//         )}
//       </View>

//       {/* Glow Ring */}
//       <Animated.View
//         style={[styles.glowWrapper, { transform: [{ rotate }] }]}
//       >
//         <LinearGradient
//           colors={['#FF6A00', '#FF8C42', '#FF6A00']}
//           style={styles.glowRing}
//         />
//       </Animated.View>

//       <LinearGradient
//         colors={['#FFF1E0', '#FFE2C4']}
//         style={styles.innerCircle}
//       />

//       <Image
//         source={require('../../assets/logo.png')}
//         style={styles.logo}
//         resizeMode="contain"
//       />

//       <Text style={styles.tagline}>
//         Your Moments. Instantly Found.
//       </Text>

//       <ActivityIndicator color="#FF6A00" style={{ marginTop: 26 }} />
//     </LinearGradient>
//   );
// }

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

//   searchWrapper: {
//     position: 'absolute',
//     top: 46,
//     left: 16,
//     right: 16,
//     zIndex: 10,
//   },

//   searchBox: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: 'rgba(255,255,255,0.92)',
//     borderRadius: 14,
//     paddingHorizontal: 14,
//     height: 48,
//     elevation: 6,
//   },

//   searchIcon: { fontSize: 18, marginRight: 8 },
//   searchInput: { flex: 1, fontSize: 15, color: '#7A3A00' },

//   dropdown: {
//     marginTop: 8,
//     backgroundColor: '#FFF',
//     borderRadius: 14,
//     maxHeight: 180,
//     overflow: 'hidden',
//     elevation: 8,
//   },

//   schoolItem: {
//     paddingVertical: 12,
//     paddingHorizontal: 16,
//     borderBottomWidth: 0.5,
//     borderColor: '#F0E0D0',
//   },

//   schoolText: { fontSize: 14, color: '#5A2A00' },

//   glowWrapper: { position: 'absolute' },

//   glowRing: {
//     width: RING_SIZE,
//     height: RING_SIZE,
//     borderRadius: RING_SIZE / 2,
//   },

//   innerCircle: {
//     position: 'absolute',
//     width: RING_SIZE * 0.86,
//     height: RING_SIZE * 0.86,
//     borderRadius: (RING_SIZE * 0.86) / 2,
//   },

//   logo: { width: LOGO_SIZE, height: LOGO_SIZE },
//   tagline: { marginTop: 36, fontSize: 15, color: '#7A3A00' },
// });


import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ActivityIndicator,
  Dimensions,
  Animated,
  PanResponder,
  TextInput,
  TouchableOpacity,
  FlatList,
  Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width } = Dimensions.get('window');
const TOTAL_SCREENS = 5;
const CURRENT_INDEX = 0;

const RING_SIZE = width * 0.72;
const LOGO_SIZE = width * 0.32;

export default function SplashScreen() {
  const navigation = useNavigation();
  const rotateAnim = useRef(new Animated.Value(0)).current;

  const [query, setQuery] = useState('');
  const [showList, setShowList] = useState(false);
  const [schools, setSchools] = useState([]);
  const [loadingSchools, setLoadingSchools] = useState(false);
  const [selectedSchool, setSelectedSchool] = useState(null); // IMPORTANT

  useEffect(() => {
    const animation = Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 3000,
        useNativeDriver: true,
      })
    );
    animation.start();
    return () => animation.stop();
  }, []);

  useEffect(() => {
    fetchSchools();
  }, []);

  const fetchSchools = async () => {
    try {
      setLoadingSchools(true);

      const res = await axios.get('http://localhost:5000/api/schools');

      if (res?.data?.success && Array.isArray(res.data.data)) {
        setSchools(res.data.data);
      } else {
        setSchools([]);
      }
    } catch (error) {
      console.log('School fetch error:', error);
      setSchools([]);
    } finally {
      setLoadingSchools(false);
    }
  };

  const filteredSchools =
    query.length === 0
      ? []
      : schools.filter((s) =>
          (s?.school_name || '')
            .toLowerCase()
            .includes(query.toLowerCase().trim())
        );

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gesture) =>
        Math.abs(gesture.dx) > 30,
      onPanResponderRelease: (_, gesture) => {
        if (gesture.dx < -50) {
          if (!selectedSchool) {
            Alert.alert("Select School", "Please select your school first");
            return;
          }

          navigation.navigate('InstitutionVerification', {
            school_id: selectedSchool.school_id,
            school_code: selectedSchool.school_code,
            school_name: selectedSchool.school_name,
          });
        }
      },
    })
  ).current;

  const rotate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const handleSelectSchool = async (item) => {
    setSelectedSchool(item);
    setQuery(item.school_name);
    setShowList(false);

    await AsyncStorage.setItem('school_id', item.school_id.toString());
    await AsyncStorage.setItem('school_code', item.school_code || '');
    await AsyncStorage.setItem('school_name', item.school_name || '');

    navigation.navigate('InstitutionVerification', {
      school_id: item.school_id,
      school_code: item.school_code,
      school_name: item.school_name,
    });
  };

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

      {/* Search */}
      <View style={styles.searchWrapper}>
        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>🔍</Text>

          <TextInput
            placeholder="Search your school..."
            placeholderTextColor="#B36A2E"
            value={query}
            onChangeText={(text) => {
              setQuery(text);
              setShowList(true);
              setSelectedSchool(null); // reset if typing again
            }}
            style={styles.searchInput}
          />
        </View>

        {showList && query.length > 0 && (
          <View style={styles.dropdown}>
            {loadingSchools ? (
              <ActivityIndicator style={{ margin: 12 }} />
            ) : (
              <FlatList
                keyboardShouldPersistTaps="handled"
                data={filteredSchools}
                keyExtractor={(item) =>
                  item.school_id.toString()
                }
                renderItem={({ item }) => (
                  <TouchableOpacity
                    style={styles.schoolItem}
                    onPress={() => handleSelectSchool(item)}
                  >
                    <Text style={styles.schoolText}>
                      {item.school_name}
                    </Text>
                  </TouchableOpacity>
                )}
              />
            )}
          </View>
        )}
      </View>

      {/* Glow Ring */}
      <Animated.View
        style={[styles.glowWrapper, { transform: [{ rotate }] }]}
      >
        <LinearGradient
          colors={['#FF6A00', '#FF8C42', '#FF6A00']}
          style={styles.glowRing}
        />
      </Animated.View>

      <LinearGradient
        colors={['#FFF1E0', '#FFE2C4']}
        style={styles.innerCircle}
      />

      <Image
        source={require('../../assets/logo.png')}
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={styles.tagline}>
        Your Moments. Instantly Found.
      </Text>

      <ActivityIndicator color="#FF6A00" style={{ marginTop: 26 }} />
    </LinearGradient>
  );
}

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

  searchWrapper: {
    position: 'absolute',
    top: 46,
    left: 16,
    right: 16,
    zIndex: 10,
  },

  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.92)',
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 48,
    elevation: 6,
  },

  searchIcon: { fontSize: 18, marginRight: 8 },
  searchInput: { flex: 1, fontSize: 15, color: '#7A3A00' },

  dropdown: {
    marginTop: 8,
    backgroundColor: '#FFF',
    borderRadius: 14,
    maxHeight: 180,
    overflow: 'hidden',
    elevation: 8,
  },

  schoolItem: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 0.5,
    borderColor: '#F0E0D0',
  },

  schoolText: { fontSize: 14, color: '#5A2A00' },

  glowWrapper: { position: 'absolute' },

  glowRing: {
    width: RING_SIZE,
    height: RING_SIZE,
    borderRadius: RING_SIZE / 2,
  },

  innerCircle: {
    position: 'absolute',
    width: RING_SIZE * 0.86,
    height: RING_SIZE * 0.86,
    borderRadius: (RING_SIZE * 0.86) / 2,
  },

  logo: { width: LOGO_SIZE, height: LOGO_SIZE },
  tagline: { marginTop: 36, fontSize: 15, color: '#7A3A00' },
});
