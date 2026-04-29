// import React from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   Dimensions,
//   Image,
//   FlatList,
//   TouchableOpacity,
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import MainLayout from '../navigation/MainLayout';

// const { width } = Dimensions.get('window');
// const ITEM_SIZE = (width - 48) / 2; // 2 columns with padding

// // const MOCK_MOMENTS = Array.from({ length: 14 }).map((_, i) => ({
// //   id: i.toString(),
// //   image: `https://picsum.photos/40${i}/50${i}`,
// //   event: 'Annual Sports Day',
// //   locked: i % 3 === 0, // mock locked photos
// // }));
// const EVENTS = [
//   'Annual Sports Day',
//   'Freshers’ Day',
//   'Farewell Ceremony',
//   'Cultural Fest',
//   'Convocation Day',
//   'Science Exhibition',
//   'Independence Day',
//   'Annual Day Function',
//   'College Fest Night',
//   'Debate Competition',
// ];

// const MOCK_MOMENTS = Array.from({ length: 18 }).map((_, i) => ({
//   id: i.toString(),
//   image: `https://picsum.photos/40${i}/50${i}`,
//   event: EVENTS[i % EVENTS.length],
//   locked: i % 3 === 0, // unpaid photos
// }));


// const MomentsGridScreen = () => {
//   const renderItem = ({ item }) => (
//     <TouchableOpacity activeOpacity={0.85} style={styles.card}>
//       <Image source={{ uri: item.image }} style={styles.image} />

//       {/* Dark overlay */}
//       <View style={styles.overlay} />

//       {/* Event Label */}
//       <View style={styles.eventTag}>
//         <Text style={styles.eventText}>{item.event}</Text>
//       </View>

//       {/* Lock Overlay */}
//       {item.locked && (
//         <View style={styles.lockOverlay}>
//           <Text style={styles.lockIcon}>🔒</Text>
//         </View>
//       )}
//     </TouchableOpacity>
//   );

//   return (
//     <MainLayout>
//       <LinearGradient
//         colors={['#FFF7F0', '#FFE8D1', '#FFFFFF']}
//         style={{ flex: 1 }}
//       >
//         {/* HEADER */}
//         <View style={styles.header}>
//           <Text style={styles.headerTitle}>My Moments</Text>
//           <Text style={styles.headerSubtitle}>
//             Face-recognized photos just for you
//           </Text>
//         </View>

//         {/* GRID */}
//         <FlatList
//           data={MOCK_MOMENTS}
//           keyExtractor={(item) => item.id}
//           renderItem={renderItem}
//           numColumns={2}
//           columnWrapperStyle={styles.row}
//           showsVerticalScrollIndicator={false}
//           contentContainerStyle={styles.list}
//           onEndReachedThreshold={0.4}
//           onEndReached={() => {
//             // Infinite scroll hook (API later)
//           }}
//         />
//       </LinearGradient>
//     </MainLayout>
//   );
// };

// export default MomentsGridScreen;

// /* ================= STYLES ================= */

// const styles = StyleSheet.create({
//   /* HEADER */
//   header: {
//     paddingHorizontal: 16,
//     paddingTop: 12,
//     paddingBottom: 16,
//   },

//   headerTitle: {
//     fontSize: 24,
//     fontWeight: '800',
//     color: '#7A3A00',
//   },

//   headerSubtitle: {
//     marginTop: 4,
//     fontSize: 14,
//     color: '#9A5A1F',
//   },

//   /* LIST */
//   list: {
//     paddingHorizontal: 16,
//     paddingBottom: 40,
//   },

//   row: {
//     justifyContent: 'space-between',
//     marginBottom: 16,
//   },

//   /* CARD */
//   card: {
//     width: ITEM_SIZE,
//     height: ITEM_SIZE * 1.35,
//     borderRadius: 22,
//     overflow: 'hidden',
//     backgroundColor: '#EEE',
//     elevation: 5,
//   },

//   image: {
//     ...StyleSheet.absoluteFillObject,
//   },

//   overlay: {
//     ...StyleSheet.absoluteFillObject,
//     backgroundColor: 'rgba(0,0,0,0.25)',
//   },

//   /* EVENT TAG */
//   eventTag: {
//     position: 'absolute',
//     bottom: 10,
//     left: 10,
//     right: 10,
//     backgroundColor: 'rgba(0,0,0,0.55)',
//     paddingVertical: 6,
//     paddingHorizontal: 10,
//     borderRadius: 12,
//   },

//   eventText: {
//     color: '#FFF',
//     fontSize: 12,
//     fontWeight: '700',
//   },

//   /* LOCK */
//   lockOverlay: {
//     ...StyleSheet.absoluteFillObject,
//     backgroundColor: 'rgba(0,0,0,0.55)',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },

//   lockIcon: {
//     fontSize: 28,
//   },
// });


import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Image,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import MainLayout from '../navigation/MainLayout';

const { width } = Dimensions.get('window');
const ITEM_SIZE = (width - 48) / 2;

const EVENTS = [
  'Annual Sports Day',
  'Freshers’ Day',
  'Farewell Ceremony',
  'Cultural Fest',
  'Convocation Day',
  'Science Exhibition',
  'Independence Day',
  'Annual Day Function',
  'College Fest Night',
  'Debate Competition',
];

const MOCK_MOMENTS = Array.from({ length: 20 }).map((_, i) => ({
  id: i.toString(),
  image: `https://picsum.photos/40${i}/50${i}`,
  event: EVENTS[i % EVENTS.length],
  locked: i % 4 === 0,
  type: i % 5 === 0 ? 'video' : 'photo', // mix photos + videos
}));

const MomentsGridScreen = () => {
  const renderItem = ({ item }) => (
    <TouchableOpacity activeOpacity={0.85} style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.image} />

      {/* Dark overlay */}
      <View style={styles.overlay} />

      {/* Event Label */}
      <View style={styles.eventTag}>
        <Text style={styles.eventText}>{item.event}</Text>
      </View>

      {/* Video Indicator */}
      {item.type === 'video' && (
        <View style={styles.videoIconWrapper}>
          <Text style={styles.videoIcon}>▶</Text>
        </View>
      )}

      {/* Lock Overlay */}
      {item.locked && (
        <View style={styles.lockOverlay}>
          <Text style={styles.lockIcon}>🔒</Text>
        </View>
      )}
    </TouchableOpacity>
  );

  return (
    <MainLayout>
      <LinearGradient
        colors={['#FFF7F0', '#FFE8D1', '#FFFFFF']}
        style={{ flex: 1 }}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>My Moments</Text>
          <Text style={styles.headerSubtitle}>
            Your photos & videos from campus events
          </Text>
        </View>

        {/* GRID */}
        <FlatList
          data={MOCK_MOMENTS}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          numColumns={2}
          columnWrapperStyle={styles.row}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.list}
          onEndReachedThreshold={0.4}
          onEndReached={() => {
            // Infinite load later
          }}
        />
      </LinearGradient>
    </MainLayout>
  );
};

export default MomentsGridScreen;

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 16,
  },

  headerTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#7A3A00',
  },

  headerSubtitle: {
    marginTop: 4,
    fontSize: 14,
    color: '#9A5A1F',
  },

  list: {
    paddingHorizontal: 16,
    paddingBottom: 40,
  },

  row: {
    justifyContent: 'space-between',
    marginBottom: 16,
  },

  card: {
    width: ITEM_SIZE,
    height: ITEM_SIZE * 1.35,
    borderRadius: 22,
    overflow: 'hidden',
    backgroundColor: '#EEE',
    elevation: 5,
  },

  image: {
    ...StyleSheet.absoluteFillObject,
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.25)',
  },

  eventTag: {
    position: 'absolute',
    bottom: 10,
    left: 10,
    right: 10,
    backgroundColor: 'rgba(0,0,0,0.55)',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 12,
  },

  eventText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '700',
  },

  /* VIDEO */
  videoIconWrapper: {
    position: 'absolute',
    top: '45%',
    left: '45%',
    backgroundColor: 'rgba(0,0,0,0.6)',
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: 'center',
    alignItems: 'center',
  },

  videoIcon: {
    color: '#FFF',
    fontSize: 18,
    marginLeft: 3,
  },

  /* LOCK */
  lockOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  lockIcon: {
    fontSize: 28,
  },
});

