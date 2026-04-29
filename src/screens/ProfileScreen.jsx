// import React from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   Dimensions,
//   Image,
//   ScrollView,
//   TouchableOpacity,
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import MainLayout from '../navigation/MainLayout';

// const { width } = Dimensions.get('window');

// const ProfileScreen = () => {
//   return (
//     <MainLayout>
//       <LinearGradient
//         colors={['#FFF7F0', '#FFE8D1', '#FFFFFF']}
//         style={{ flex: 1 }}
//       >
//         <ScrollView
//           showsVerticalScrollIndicator={false}
//           contentContainerStyle={styles.container}
//         >

//           {/* ================= PROFILE CARD ================= */}
//           <LinearGradient
//             colors={['#FFE5CC', '#FFB366', '#FF8C1A']}
//             style={styles.profileCard}
//           >
//             <View style={styles.avatarWrapper}>
//               <Image
//                 source={{ uri: 'https://picsum.photos/300' }}
//                 style={styles.avatar}
//               />
//             </View>

//             <Text style={styles.profileName}>
//               Aman Chaurasia
//             </Text>

//             <Text style={styles.profileInstitute}>
//               Graphic Era University
//             </Text>
//           </LinearGradient>

//           {/* ================= MENU ================= */}
//           <Text style={styles.sectionTitle}>
//             Account Settings
//           </Text>

//           <View style={styles.menuCard}>
//             {[
//               'Edit Profile',
//               'Purchase History',
//               'Face Data',
//               'Privacy Settings',
//               'Help Center',
//             ].map((item, index) => (
//               <TouchableOpacity
//                 key={index}
//                 activeOpacity={0.8}
//                 style={[
//                   styles.menuItem,
//                   index !== 4 && styles.menuDivider,
//                 ]}
//               >
//                 <Text style={styles.menuText}>
//                   {item}
//                 </Text>
//                 <Text style={styles.menuArrow}>›</Text>
//               </TouchableOpacity>
//             ))}
//           </View>

//         </ScrollView>
//       </LinearGradient>
//     </MainLayout>
//   );
// };
// //style sheet remain same 

// export default ProfileScreen;

// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   Dimensions,
//   Image,
//   ScrollView,
//   TouchableOpacity,
//   ActivityIndicator,
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import MainLayout from '../navigation/MainLayout';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import axios from 'axios';

// const { width } = Dimensions.get('window');
// const API_BASE = 'http://localhost:5000/api';

// const ProfileScreen = () => {
//   const [profile, setProfile] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetchProfile();
//   }, []);

//   const fetchProfile = async () => {
//     try {
//       const studentId = await AsyncStorage.getItem('student_id');
//       if (!studentId) return;

//       const res = await axios.get(`${API_BASE}/students/${studentId}`);
//       if (res.data.success) {
//         setProfile(res.data.student);
//       }
//     } catch (err) {
//       console.log('Profile fetch error:', err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (loading) {
//     return (
//       <MainLayout>
//         <LinearGradient
//           colors={['#FFF7F0', '#FFE8D1', '#FFFFFF']}
//           style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}
//         >
//           <ActivityIndicator size="large" color="#FF6A00" />
//         </LinearGradient>
//       </MainLayout>
//     );
//   }

//   return (
//     <MainLayout>
//       <LinearGradient
//         colors={['#FFF7F0', '#FFE8D1', '#FFFFFF']}
//         style={{ flex: 1 }}
//       >
//         <ScrollView
//           showsVerticalScrollIndicator={false}
//           contentContainerStyle={styles.container}
//         >

//           {/* ================= PROFILE CARD ================= */}
//           <LinearGradient
//             colors={['#FFE5CC', '#FFB366', '#FF8C1A']}
//             style={styles.profileCard}
//           >
//             <View style={styles.avatarWrapper}>
//               <Image
//                 source={
//                   profile?.face_image_url
//                     ? { uri: profile.face_image_url }
//                     : require('../../assets/logo.png')
//                 }
//                 style={styles.avatar}
//               />
//             </View>

//             <Text style={styles.profileName}>
//               {profile?.name || 'Student'}
//             </Text>

//             <Text style={styles.profileInstitute}>
//               {profile?.school_name || ''}
//             </Text>

//             <Text style={styles.profileClass}>
//               Class {profile?.class || ''}
//             </Text>
//           </LinearGradient>

//           {/* ================= INFO CARD ================= */}
//           <View style={styles.infoCard}>
//             <View style={styles.infoRow}>
//               <Text style={styles.infoLabel}>Admission No.</Text>
//               <Text style={styles.infoValue}>
//                 {profile?.admission_no || '-'}
//               </Text>
//             </View>
//             <View style={[styles.infoRow, { borderBottomWidth: 0 }]}>
//               <Text style={styles.infoLabel}>Phone</Text>
//               <Text style={styles.infoValue}>
//                 {profile?.phone || '-'}
//               </Text>
//             </View>
//           </View>

//           {/* ================= MENU ================= */}
//           <Text style={styles.sectionTitle}>Account Settings</Text>

//           <View style={styles.menuCard}>
//             {[
//               'Edit Profile',
//               'Purchase History',
//               'Face Data',
//               'Privacy Settings',
//               'Help Center',
//             ].map((item, index) => (
//               <TouchableOpacity
//                 key={index}
//                 activeOpacity={0.8}
//                 style={[
//                   styles.menuItem,
//                   index !== 4 && styles.menuDivider,
//                 ]}
//               >
//                 <Text style={styles.menuText}>{item}</Text>
//                 <Text style={styles.menuArrow}>›</Text>
//               </TouchableOpacity>
//             ))}
//           </View>

//         </ScrollView>
//       </LinearGradient>
//     </MainLayout>
//   );
// };

// export default ProfileScreen;

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Image,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import MainLayout from '../navigation/MainLayout';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

const { width } = Dimensions.get('window');

const API_BASE = 'http://localhost:5000/api';

const ProfileScreen = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, []);

  // const fetchProfile = async () => {
  //   try {
  //     // ✅ TOKEN FETCH
  //     const token = await AsyncStorage.getItem('student_token');

  //     if (!token) {
  //       console.log('No token found');
  //       return;
  //     }

  //     // ✅ CALL /me API
  //     const res = await axios.get(`${API_BASE}/students/me/profile`, {
  //       headers: {
  //         Authorization: `Bearer ${token}`,
  //       },
  //     });

  //     if (res.data.success) {
  //       setProfile(res.data.student);
  //     }

  //   } catch (err) {
  //     console.log('Profile fetch error:', err?.response?.data || err.message);
  //   } finally {
  //     setLoading(false);
  //   }
  // };
  const fetchProfile = async () => {
    try {
      const token = await AsyncStorage.getItem('student_token');
      if (!token) {
        console.log('No token found');
        return;
      }

      const res = await axios.get(`${API_BASE}/students/me/profile`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      // ✅ success check hatao, directly data lo
      const data = res.data;

      setProfile({
        name: `${data.stu_first_name} ${data.stu_last_name}`,
        school_name: data.school_code,
        class: data.class_id,
        admission_no: data.stu_admission_no,
        phone: data.stu_phone,
        face_image_url: null,
      });

    } catch (err) {
      console.log('Profile fetch error:', err?.response?.data || err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <MainLayout>
        <LinearGradient
          colors={['#FFF7F0', '#FFE8D1', '#FFFFFF']}
          style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}
        >
          <ActivityIndicator size="large" color="#FF6A00" />
        </LinearGradient>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <LinearGradient
        colors={['#FFF7F0', '#FFE8D1', '#FFFFFF']}
        style={{ flex: 1 }}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.container}
        >

          {/* ================= PROFILE CARD ================= */}
          <LinearGradient
            colors={['#FFE5CC', '#FFB366', '#FF8C1A']}
            style={styles.profileCard}
          >
            <View style={styles.avatarWrapper}>
              <Image
                source={
                  profile?.face_image_url
                    ? { uri: profile.face_image_url }
                    : require('../../assets/logo.png')
                }
                style={styles.avatar}
              />
            </View>

            <Text style={styles.profileName}>
              {profile?.name || 'Student'}
            </Text>

            <Text style={styles.profileInstitute}>
              {profile?.school_name || ''}
            </Text>

            <Text style={styles.profileClass}>
              Class {profile?.class || ''}
            </Text>
          </LinearGradient>

          {/* ================= INFO CARD ================= */}
          <View style={styles.infoCard}>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Admission No.</Text>
              <Text style={styles.infoValue}>
                {profile?.admission_no || '-'}
              </Text>
            </View>
            <View style={[styles.infoRow, { borderBottomWidth: 0 }]}>
              <Text style={styles.infoLabel}>Phone</Text>
              <Text style={styles.infoValue}>
                {profile?.phone || '-'}
              </Text>
            </View>
          </View>

          {/* ================= MENU ================= */}
          <Text style={styles.sectionTitle}>Account Settings</Text>

          <View style={styles.menuCard}>
            {[
              'Edit Profile',
              'Purchase History',
              'Face Data',
              'Privacy Settings',
              'Help Center',
            ].map((item, index) => (
              <TouchableOpacity
                key={index}
                activeOpacity={0.8}
                style={[
                  styles.menuItem,
                  index !== 4 && styles.menuDivider,
                ]}
              >
                <Text style={styles.menuText}>{item}</Text>
                <Text style={styles.menuArrow}>›</Text>
              </TouchableOpacity>
            ))}
          </View>

        </ScrollView>
      </LinearGradient>
    </MainLayout>
  );
};

export default ProfileScreen;
//stylesheet remain same

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: {
    padding: 16,
    paddingBottom: 40,
  },

  /* PROFILE */
  profileCard: {
    borderRadius: 28,
    paddingVertical: 32,
    alignItems: 'center',
    marginBottom: 32,
    elevation: 8,
  },

  avatarWrapper: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    elevation: 6,
  },

  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
  },

  profileName: {
    fontSize: 22,
    fontWeight: '800',
    color: '#FFF',
    marginBottom: 6,
  },

  profileInstitute: {
    fontSize: 14,
    color: '#FFE5CC',
    fontWeight: '600',
  },

  /* SECTION */
  sectionTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: '#7A3A00',
    marginBottom: 14,
  },

  /* MENU */
  menuCard: {
    backgroundColor: '#FFF',
    borderRadius: 22,
    paddingVertical: 6,
    elevation: 6,
  },

  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 18,
    paddingHorizontal: 20,
  },

  menuDivider: {
    borderBottomWidth: 1,
    borderBottomColor: '#F2E6D8',
  },

  menuText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#4A2A00',
  },

  menuArrow: {
    fontSize: 22,
    fontWeight: '800',
    color: '#FF8C1A',
  },
});
