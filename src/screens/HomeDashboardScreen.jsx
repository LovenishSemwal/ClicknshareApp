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

// export default function HomeDashboardScreen() {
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


//           {/* ================= HERO ================= */}
//           <LinearGradient
//             colors={['#FFE5CC', '#FFB366', '#FF8C1A']}
//             style={styles.hero}
//           >
//             <Image
//               source={{ uri: 'https://picsum.photos/400/500' }}
//               style={styles.heroImage}
//               blurRadius={18}
//             />

//             <View style={styles.heroDarkOverlay} />

//             <View style={styles.heroContent}>
//               <Text style={styles.heroTitle}>
//                 We found 12 new photos of you 🎉
//               </Text>

//               <Text style={styles.heroSubtitle}>
//                 Captured from your recent events
//               </Text>

//               <TouchableOpacity
//                 activeOpacity={0.9}
//                 style={styles.heroCTA}
//               >
//                 <Text style={styles.heroCTAText}>
//                   View My Moments
//                 </Text>
//               </TouchableOpacity>
//             </View>
//           </LinearGradient>

//           {/* ================= EVENTS ================= */}
//           <Text style={styles.sectionTitle}>
//             Recent Events
//           </Text>

//           <ScrollView
//             horizontal
//             showsHorizontalScrollIndicator={false}
//             contentContainerStyle={styles.eventsRow}
//           >
//             {[1, 2, 3].map((_, index) => (
//               <View key={index} style={styles.eventCard}>
//                 <Image
//                   source={{ uri: `https://picsum.photos/400/30${index}` }}
//                   style={styles.eventImage}
//                 />

//                 <View style={styles.eventGradient} />

//                 <View style={styles.eventText}>
//                   <Text style={styles.eventTitle}>
//                     Annual Sports Day
//                   </Text>
//                   <Text style={styles.eventDate}>
//                     12 Jan 2026
//                   </Text>
//                 </View>
//               </View>
//             ))}
//           </ScrollView>

//           {/* ================= LIVE EVENT ================= */}
//           <Text style={styles.sectionTitle}>
//             Live Event
//           </Text>

//           <View style={styles.liveCard}>
//             <Image
//               source={{ uri: 'https://picsum.photos/500/300' }}
//               style={styles.liveImage}
//             />

//             <View style={styles.liveOverlay} />

//             <View style={styles.liveBadge}>
//               <Text style={styles.liveBadgeText}>LIVE</Text>
//             </View>

//             <View style={styles.liveContent}>
//               <Text style={styles.liveTitle}>
//                 Live at Auditorium
//               </Text>

//               <TouchableOpacity
//                 activeOpacity={0.9}
//                 style={styles.liveCTA}
//               >
//                 <Text style={styles.liveCTAText}>
//                   Watch Live
//                 </Text>
//               </TouchableOpacity>
//             </View>
//           </View>

//           {/* </ScrollView>
//     </MainLayout> */}
//         </ScrollView>
//       </LinearGradient>
//     </MainLayout>

//   );
// }

// /* ================= STYLES ================= */

// const styles = StyleSheet.create({
//   container: {
//     padding: 16,
//     paddingBottom: 40,
//   },

//   /* HERO */
//   hero: {
//     height: 260,
//     borderRadius: 26,
//     overflow: 'hidden',
//     marginBottom: 32,
//   },

//   heroImage: {
//     ...StyleSheet.absoluteFillObject,
//   },

//   heroDarkOverlay: {
//     ...StyleSheet.absoluteFillObject,
//     backgroundColor: 'rgba(0,0,0,0.35)',
//   },

//   heroContent: {
//     flex: 1,
//     justifyContent: 'flex-end',
//     padding: 22,
//   },

//   heroTitle: {
//     fontSize: 22,
//     fontWeight: '800',
//     color: '#FFF',
//     marginBottom: 6,
//   },

//   heroSubtitle: {
//     fontSize: 14,
//     color: '#FFE5CC',
//     marginBottom: 16,
//   },

//   heroCTA: {
//     backgroundColor: '#FF6A00',
//     paddingVertical: 12,
//     paddingHorizontal: 22,
//     borderRadius: 16,
//     alignSelf: 'flex-start',
//     elevation: 4,
//   },

//   heroCTAText: {
//     color: '#FFF',
//     fontSize: 15,
//     fontWeight: '700',
//   },

//   /* SECTION */
//   sectionTitle: {
//     fontSize: 19,
//     fontWeight: '800',
//     color: '#7A3A00',
//     marginBottom: 14,
//   },

//   /* EVENTS */
//   eventsRow: {
//     paddingRight: 16,
//     marginBottom: 32,
//   },

//   eventCard: {
//     width: width * 0.72,
//     height: 160,
//     borderRadius: 22,
//     marginRight: 16,
//     overflow: 'hidden',
//     backgroundColor: '#EEE',
//     elevation: 5,
//   },

//   eventImage: {
//     ...StyleSheet.absoluteFillObject,
//   },

//   eventGradient: {
//     ...StyleSheet.absoluteFillObject,
//     backgroundColor: 'rgba(0,0,0,0.3)',
//   },

//   eventText: {
//     position: 'absolute',
//     bottom: 16,
//     left: 16,
//   },

//   eventTitle: {
//     color: '#FFF',
//     fontSize: 16,
//     fontWeight: '800',
//   },

//   eventDate: {
//     color: '#FFE5CC',
//     fontSize: 13,
//   },

//   /* LIVE */
//   liveCard: {
//     height: 190,
//     borderRadius: 24,
//     overflow: 'hidden',
//     elevation: 6,
//   },

//   liveImage: {
//     ...StyleSheet.absoluteFillObject,
//   },

//   liveOverlay: {
//     ...StyleSheet.absoluteFillObject,
//     backgroundColor: 'rgba(0,0,0,0.35)',
//   },

//   liveBadge: {
//     position: 'absolute',
//     top: 14,
//     left: 14,
//     backgroundColor: '#E53935',
//     paddingHorizontal: 12,
//     paddingVertical: 4,
//     borderRadius: 10,
//     zIndex: 2,
//   },

//   liveBadgeText: {
//     color: '#FFF',
//     fontSize: 12,
//     fontWeight: '800',
//   },

//   liveContent: {
//     flex: 1,
//     justifyContent: 'flex-end',
//     padding: 18,
//   },

//   liveTitle: {
//     fontSize: 18,
//     fontWeight: '800',
//     color: '#FFF',
//     marginBottom: 12,
//   },

//   liveCTA: {
//     backgroundColor: '#FF6A00',
//     paddingVertical: 12,
//     paddingHorizontal: 20,
//     borderRadius: 16,
//     alignSelf: 'flex-start',
//   },

//   liveCTAText: {
//     color: '#FFF',
//     fontSize: 14,
//     fontWeight: '700',
//   },
// });




// import React, { useEffect, useState } from 'react';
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

// export default function HomeDashboardScreen() {
//   const [events, setEvents] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetchGallery();
//   }, []);

//   const fetchGallery = async () => {
//     try {
//       const studentId = await AsyncStorage.getItem('student_id');
//       if (!studentId) return;

//       const res = await axios.get(
//         `${API_BASE}/gallery/${studentId}`
//       );

//       setEvents(res.data || []);
//     } catch (err) {
//       console.log('Gallery error:', err);
//     } finally {
//       setLoading(false);
//     }
//   };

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

//           {/* ================= HERO ================= */}
//           <LinearGradient
//             colors={['#FFE5CC', '#FFB366', '#FF8C1A']}
//             style={styles.hero}
//           >
//             <Image
//               source={{
//                 uri:
//                   events[0]?.media[0]?.url ||
//                   'https://picsum.photos/400/500',
//               }}
//               style={styles.heroImage}
//               blurRadius={18}
//             />

//             <View style={styles.heroDarkOverlay} />

//             <View style={styles.heroContent}>
//               <Text style={styles.heroTitle}>
//                 We found {events.reduce((a, e) => a + e.media.length, 0)} photos of you 🎉
//               </Text>

//               <Text style={styles.heroSubtitle}>
//                 Captured from your recent events
//               </Text>

//               <TouchableOpacity
//                 activeOpacity={0.9}
//                 style={styles.heroCTA}
//               >
//                 <Text style={styles.heroCTAText}>
//                   View My Moments
//                 </Text>
//               </TouchableOpacity>
//             </View>
//           </LinearGradient>

//           {/* ================= EVENTS ================= */}
//           <Text style={styles.sectionTitle}>
//             Your Events
//           </Text>

//           {loading ? (
//             <ActivityIndicator size="large" color="#FF6A00" />
//           ) : events.length === 0 ? (
//             <Text style={styles.emptyText}>
//               No photos found yet.
//             </Text>
//           ) : (
//             events.map(event => (
//               <View key={event.event_name} style={{ marginBottom: 32 }}>
//                 <Text style={styles.eventHeading}>
//                   {event.event_name}
//                 </Text>

//                 <ScrollView
//                   horizontal
//                   showsHorizontalScrollIndicator={false}
//                   contentContainerStyle={styles.eventsRow}
//                 >
//                   {event.media.map(item => (
//                     <Image
//                       key={item.archive_id}
//                       source={{ uri: item.url }}
//                       style={styles.eventImage}
//                     />
//                   ))}
//                 </ScrollView>
//               </View>
//             ))
//           )}

//           {/* ================= LIVE EVENT (UNCHANGED) ================= */}
//           <Text style={styles.sectionTitle}>
//             Live Event
//           </Text>

//           <View style={styles.liveCard}>
//             <Image
//               source={{ uri: 'https://picsum.photos/500/300' }}
//               style={styles.liveImage}
//             />

//             <View style={styles.liveOverlay} />

//             <View style={styles.liveBadge}>
//               <Text style={styles.liveBadgeText}>LIVE</Text>
//             </View>

//             <View style={styles.liveContent}>
//               <Text style={styles.liveTitle}>
//                 Live at Auditorium
//               </Text>

//               <TouchableOpacity
//                 activeOpacity={0.9}
//                 style={styles.liveCTA}
//               >
//                 <Text style={styles.liveCTAText}>
//                   Watch Live
//                 </Text>
//               </TouchableOpacity>
//             </View>
//           </View>

//         </ScrollView>
//       </LinearGradient>
//     </MainLayout>
//   );
// }

// /* ================= STYLES ================= */

// const styles = StyleSheet.create({
//   container: {
//     padding: 16,
//     paddingBottom: 40,
//   },

//   hero: {
//     height: 260,
//     borderRadius: 26,
//     overflow: 'hidden',
//     marginBottom: 32,
//   },

//   heroImage: {
//     ...StyleSheet.absoluteFillObject,
//   },

//   heroDarkOverlay: {
//     ...StyleSheet.absoluteFillObject,
//     backgroundColor: 'rgba(0,0,0,0.35)',
//   },

//   heroContent: {
//     flex: 1,
//     justifyContent: 'flex-end',
//     padding: 22,
//   },

//   heroTitle: {
//     fontSize: 22,
//     fontWeight: '800',
//     color: '#FFF',
//     marginBottom: 6,
//   },

//   heroSubtitle: {
//     fontSize: 14,
//     color: '#FFE5CC',
//     marginBottom: 16,
//   },

//   heroCTA: {
//     backgroundColor: '#FF6A00',
//     paddingVertical: 12,
//     paddingHorizontal: 22,
//     borderRadius: 16,
//     alignSelf: 'flex-start',
//   },

//   heroCTAText: {
//     color: '#FFF',
//     fontSize: 15,
//     fontWeight: '700',
//   },

//   sectionTitle: {
//     fontSize: 19,
//     fontWeight: '800',
//     color: '#7A3A00',
//     marginBottom: 14,
//   },

//   eventHeading: {
//     fontSize: 16,
//     fontWeight: '700',
//     color: '#7A3A00',
//     marginBottom: 10,
//   },

//   eventsRow: {
//     paddingRight: 16,
//   },

//   eventImage: {
//     width: width * 0.65,
//     height: 160,
//     borderRadius: 22,
//     marginRight: 16,
//     backgroundColor: '#EEE',
//   },

//   emptyText: {
//     textAlign: 'center',
//     color: '#8A5A2B',
//     marginVertical: 40,
//   },

//   /* LIVE EVENT (UNCHANGED) */
//   liveCard: {
//     height: 190,
//     borderRadius: 24,
//     overflow: 'hidden',
//     elevation: 6,
//   },

//   liveImage: {
//     ...StyleSheet.absoluteFillObject,
//   },

//   liveOverlay: {
//     ...StyleSheet.absoluteFillObject,
//     backgroundColor: 'rgba(0,0,0,0.35)',
//   },

//   liveBadge: {
//     position: 'absolute',
//     top: 14,
//     left: 14,
//     backgroundColor: '#E53935',
//     paddingHorizontal: 12,
//     paddingVertical: 4,
//     borderRadius: 10,
//   },

//   liveBadgeText: {
//     color: '#FFF',
//     fontSize: 12,
//     fontWeight: '800',
//   },

//   liveContent: {
//     flex: 1,
//     justifyContent: 'flex-end',
//     padding: 18,
//   },

//   liveTitle: {
//     fontSize: 18,
//     fontWeight: '800',
//     color: '#FFF',
//     marginBottom: 12,
//   },

//   liveCTA: {
//     backgroundColor: '#FF6A00',
//     paddingVertical: 12,
//     paddingHorizontal: 20,
//     borderRadius: 16,
//     alignSelf: 'flex-start',
//   },

//   liveCTAText: {
//     color: '#FFF',
//     fontSize: 14,
//     fontWeight: '700',
//   },
// });





import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Image,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import MainLayout from '../navigation/MainLayout';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

const { width } = Dimensions.get('window');
const API_BASE = 'http://localhost:5000/api';

export default function HomeDashboardScreen() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [photoCount, setPhotoCount] = useState(0);

  // ✅ Initial load
  useEffect(() => {
    fetchGallery();
  }, []);

  // ✅ Auto-refresh every 10 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      fetchGallery(true); // Silent refresh
    }, 10000); // 10 seconds

    return () => clearInterval(interval);
  }, []);

  const fetchGallery = async (silent = false) => {
    try {
      if (!silent) setLoading(true);

      const studentId = await AsyncStorage.getItem('student_id');
      if (!studentId) return;

      const res = await axios.get(`${API_BASE}/gallery/${studentId}`);

      const newEvents = res.data || [];
      const newCount = newEvents.reduce((a, e) => a + e.media.length, 0);

      // ✅ Only update if new photos found
      if (newCount !== photoCount || !silent) {
        setEvents(newEvents);
        setPhotoCount(newCount);
        
        // Show notification if new photos found during auto-refresh
        if (silent && newCount > photoCount) {
          console.log(`🎉 ${newCount - photoCount} new photos found!`);
          // You can add a toast/alert here
        }
      }

    } catch (err) {
      console.log('Gallery error:', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // ✅ Pull to refresh
  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchGallery();
  }, []);

  return (
    <MainLayout>
      <LinearGradient
        colors={['#FFF7F0', '#FFE8D1', '#FFFFFF']}
        style={{ flex: 1 }}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.container}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={['#FF6A00']}
              tintColor="#FF6A00"
            />
          }
        >

          {/* ================= HERO ================= */}
          <LinearGradient
            colors={['#FFE5CC', '#FFB366', '#FF8C1A']}
            style={styles.hero}
          >
            <Image
              source={{
                uri:
                  events[0]?.media[0]?.url ||
                  'https://picsum.photos/400/500',
              }}
              style={styles.heroImage}
              blurRadius={18}
            />

            <View style={styles.heroDarkOverlay} />

            <View style={styles.heroContent}>
              <Text style={styles.heroTitle}>
                We found {photoCount} photos of you 🎉
              </Text>

              <Text style={styles.heroSubtitle}>
                Captured from your recent events
              </Text>

              <TouchableOpacity
                activeOpacity={0.9}
                style={styles.heroCTA}
              >
                <Text style={styles.heroCTAText}>
                  View My Moments
                </Text>
              </TouchableOpacity>
            </View>
          </LinearGradient>

          {/* ================= REFRESH INDICATOR ================= */}
          {!loading && !refreshing && (
            <View style={styles.autoRefreshBadge}>
              <Text style={styles.autoRefreshText}>
                ✨ Auto-refreshing every 10s
              </Text>
            </View>
          )}

          {/* ================= EVENTS ================= */}
          <Text style={styles.sectionTitle}>
            Your Events
          </Text>

          {loading ? (
            <ActivityIndicator size="large" color="#FF6A00" />
          ) : events.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>
                No photos found yet.
              </Text>
              <Text style={styles.emptySubtext}>
                Photos are being scanned in background...
              </Text>
            </View>
          ) : (
            events.map(event => (
              <View key={event.event_name} style={{ marginBottom: 32 }}>
                <Text style={styles.eventHeading}>
                  {event.event_name}
                </Text>

                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.eventsRow}
                >
                  {event.media.map(item => (
                    <Image
                      key={item.archive_id}
                      source={{ uri: item.url }}
                      style={styles.eventImage}
                    />
                  ))}
                </ScrollView>
              </View>
            ))
          )}

          {/* ================= LIVE EVENT (UNCHANGED) ================= */}
          <Text style={styles.sectionTitle}>
            Live Event
          </Text>

          <View style={styles.liveCard}>
            <Image
              source={{ uri: 'https://picsum.photos/500/300' }}
              style={styles.liveImage}
            />

            <View style={styles.liveOverlay} />

            <View style={styles.liveBadge}>
              <Text style={styles.liveBadgeText}>LIVE</Text>
            </View>

            <View style={styles.liveContent}>
              <Text style={styles.liveTitle}>
                Live at Auditorium
              </Text>

              <TouchableOpacity
                activeOpacity={0.9}
                style={styles.liveCTA}
              >
                <Text style={styles.liveCTAText}>
                  Watch Live
                </Text>
              </TouchableOpacity>
            </View>
          </View>

        </ScrollView>
      </LinearGradient>
    </MainLayout>
  );
}
//stylesheet remain same

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: {
    padding: 16,
    paddingBottom: 40,
  },

  hero: {
    height: 260,
    borderRadius: 26,
    overflow: 'hidden',
    marginBottom: 32,
  },

  heroImage: {
    ...StyleSheet.absoluteFillObject,
  },

  heroDarkOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.35)',
  },

  heroContent: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: 22,
  },

  heroTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#FFF',
    marginBottom: 6,
  },

  heroSubtitle: {
    fontSize: 14,
    color: '#FFE5CC',
    marginBottom: 16,
  },

  heroCTA: {
    backgroundColor: '#FF6A00',
    paddingVertical: 12,
    paddingHorizontal: 22,
    borderRadius: 16,
    alignSelf: 'flex-start',
  },

  heroCTAText: {
    color: '#FFF',
    fontSize: 15,
    fontWeight: '700',
  },

  // ✅ NEW: Auto-refresh badge
  autoRefreshBadge: {
    backgroundColor: '#FFF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    alignSelf: 'center',
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },

  autoRefreshText: {
    fontSize: 11,
    color: '#FF6A00',
    fontWeight: '600',
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: '#7A3A00',
    marginBottom: 14,
  },

  eventHeading: {
    fontSize: 16,
    fontWeight: '700',
    color: '#7A3A00',
    marginBottom: 10,
  },

  eventsRow: {
    paddingRight: 16,
  },

  eventImage: {
    width: width * 0.65,
    height: 160,
    borderRadius: 22,
    marginRight: 16,
    backgroundColor: '#EEE',
  },

  // ✅ UPDATED: Empty state
  emptyContainer: {
    alignItems: 'center',
    marginVertical: 40,
  },

  emptyText: {
    textAlign: 'center',
    color: '#8A5A2B',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },

  emptySubtext: {
    textAlign: 'center',
    color: '#B08968',
    fontSize: 13,
  },

  /* LIVE EVENT (UNCHANGED) */
  liveCard: {
    height: 190,
    borderRadius: 24,
    overflow: 'hidden',
    elevation: 6,
  },

  liveImage: {
    ...StyleSheet.absoluteFillObject,
  },

  liveOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.35)',
  },

  liveBadge: {
    position: 'absolute',
    top: 14,
    left: 14,
    backgroundColor: '#E53935',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 10,
  },

  liveBadgeText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '800',
  },

  liveContent: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: 18,
  },

  liveTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#FFF',
    marginBottom: 12,
  },

  liveCTA: {
    backgroundColor: '#FF6A00',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 16,
    alignSelf: 'flex-start',
  },

  liveCTAText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '700',
  },
});