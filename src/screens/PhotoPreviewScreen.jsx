// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   Dimensions,
//   Image,
//   TouchableOpacity,
//   ScrollView,
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import MainLayout from '../navigation/MainLayout';

// const { width } = Dimensions.get('window');

// const BOTTOM_TAB_HEIGHT = 72;


// const PRICING_OPTIONS = [
//   { id: 'single', title: 'Single Photo', price: '₹49', subtitle: 'One memory' },
//   {
//     id: 'event',
//     title: 'Event Pass',
//     price: '₹199',
//     subtitle: 'All photos from this event',
//   },
//   {
//     id: 'year',
//     title: 'Memory Lane (Year)',
//     price: '₹999',
//     subtitle: 'All memories of the year',
//   },
// ];

// const PhotoPreviewScreen = () => {
//   const [selectedPlan, setSelectedPlan] = useState('single');

//   return (
//     <MainLayout>
//       <LinearGradient
//         colors={['#FFF7F0', '#FFE8D1', '#FFFFFF']}
//         style={{ flex: 1 }}
//       >
//         {/* SCROLLABLE CONTENT */}
//         <ScrollView
//           showsVerticalScrollIndicator={false}
//           contentContainerStyle={styles.scrollContent}
//         >
//           {/* IMAGE PREVIEW */}
//           <View style={styles.imageWrapper}>
//             <Image
//               source={{ uri: 'https://picsum.photos/600/900' }}
//               style={styles.image}
//             />

//             {/* WATERMARK */}
//             <View style={styles.watermark}>
//               <Text style={styles.watermarkText}>CliknShare</Text>
//             </View>
//           </View>

//           {/* EVENT INFO */}
//           <View style={styles.eventInfo}>
//             <Text style={styles.eventTitle}>Farewell Ceremony</Text>
//             <Text style={styles.eventSubtitle}>
//               Capture your favorite campus memories
//             </Text>
//           </View>

//           {/* PRICING OPTIONS */}
//           <View style={styles.pricingSection}>
//             {PRICING_OPTIONS.map((item) => {
//               const selected = selectedPlan === item.id;
//               return (
//                 <TouchableOpacity
//                   key={item.id}
//                   activeOpacity={0.85}
//                   onPress={() => setSelectedPlan(item.id)}
//                   style={[
//                     styles.priceCard,
//                     selected && styles.priceCardSelected,
//                   ]}
//                 >
//                   <View>
//                     <Text style={styles.priceTitle}>{item.title}</Text>
//                     <Text style={styles.priceSubtitle}>
//                       {item.subtitle}
//                     </Text>
//                   </View>

//                   <Text
//                     style={[
//                       styles.priceAmount,
//                       selected && styles.priceAmountSelected,
//                     ]}
//                   >
//                     {item.price}
//                   </Text>
//                 </TouchableOpacity>
//               );
//             })}
//           </View>
//         </ScrollView>

//         {/* STICKY PURCHASE BUTTON */}
//         <View style={styles.stickyFooter}>
//           <TouchableOpacity activeOpacity={0.9} style={styles.buyButton}>
//             <Text style={styles.buyButtonText}>Unlock Memories</Text>
//           </TouchableOpacity>
//         </View>
//       </LinearGradient>
//     </MainLayout>
//   );
// };

// export default PhotoPreviewScreen;

// /* ================= STYLES ================= */

// const styles = StyleSheet.create({
//   scrollContent: {
//     paddingBottom: 160, // IMPORTANT: prevents overlap with bottom navbar + CTA
//   },

//   imageWrapper: {
//     width: '100%',
//     height: width * 1.25,
//     borderBottomLeftRadius: 28,
//     borderBottomRightRadius: 28,
//     overflow: 'hidden',
//   },

//   image: {
//     width: '100%',
//     height: '100%',
//   },

//   watermark: {
//     position: 'absolute',
//     bottom: 20,
//     right: 20,
//     backgroundColor: 'rgba(0,0,0,0.45)',
//     paddingHorizontal: 14,
//     paddingVertical: 6,
//     borderRadius: 14,
//   },

//   watermarkText: {
//     color: '#FFF',
//     fontSize: 12,
//     fontWeight: '700',
//     letterSpacing: 1,
//   },

//   eventInfo: {
//     paddingHorizontal: 20,
//     paddingTop: 16,
//   },

//   eventTitle: {
//     fontSize: 22,
//     fontWeight: '800',
//     color: '#7A3A00',
//   },

//   eventSubtitle: {
//     marginTop: 4,
//     fontSize: 14,
//     color: '#9A5A1F',
//   },

//   pricingSection: {
//     paddingHorizontal: 16,
//     paddingTop: 20,
//     gap: 12,
//   },

//   priceCard: {
//     backgroundColor: '#FFF',
//     borderRadius: 18,
//     padding: 16,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     elevation: 3,
//     borderWidth: 1,
//     borderColor: '#EEE',
//   },

//   priceCardSelected: {
//     borderColor: '#FF6A00',
//     backgroundColor: '#FFF2E6',
//   },

//   priceTitle: {
//     fontSize: 16,
//     fontWeight: '700',
//     color: '#7A3A00',
//   },

//   priceSubtitle: {
//     fontSize: 12,
//     color: '#9A5A1F',
//     marginTop: 2,
//   },

//   priceAmount: {
//     fontSize: 18,
//     fontWeight: '800',
//     color: '#7A3A00',
//   },

//   priceAmountSelected: {
//     color: '#FF6A00',
//   },

//   stickyFooter: {
//     position: 'absolute',
//     bottom: BOTTOM_TAB_HEIGHT,
//     left: 0,
//     right: 0,
//     padding: 16,
//     backgroundColor: '#FFFFFFEE',
//   },

//   buyButton: {
//     backgroundColor: '#FF6A00',
//     borderRadius: 18,
//     paddingVertical: 16,
//     alignItems: 'center',
//   },

//   buyButtonText: {
//     color: '#FFF',
//     fontSize: 16,
//     fontWeight: '800',
//     letterSpacing: 0.5,
//   },
// });


import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Image,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import MainLayout from '../navigation/MainLayout';

const { width } = Dimensions.get('window');
const BOTTOM_TAB_HEIGHT = 72;

/* EVENTS (mock – later from backend) */
const EVENTS = [
  {
    id: 'farewell',
    name: 'Farewell Ceremony',
    image: 'https://picsum.photos/600/900?1',
  },
  {
    id: 'annual',
    name: 'Annual Day',
    image: 'https://picsum.photos/600/900?2',
  },
];

/* PRICING – MEMORY LANE REMOVED */
const PRICING_OPTIONS = [
  {
    id: 'single',
    title: 'Single Photo',
    price: '₹49',
    subtitle: 'Buy this photo only',
  },
  {
    id: 'event',
    title: 'Event Pass',
    price: '₹199',
    subtitle: 'All photos from this event',
  },
];

const PhotoPreviewScreen = () => {
  const [selectedEvent, setSelectedEvent] = useState(EVENTS[0]);
  const [selectedPlan, setSelectedPlan] = useState('single');

  return (
    <MainLayout>
      <LinearGradient
        colors={['#FFF7F0', '#FFE8D1', '#FFFFFF']}
        style={{ flex: 1 }}
      >
        {/* SCROLLABLE CONTENT */}
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.scrollContent,
            { paddingBottom: 180 + BOTTOM_TAB_HEIGHT },
          ]}
        >
          {/* IMAGE PREVIEW */}
          <View style={styles.imageWrapper}>
            <Image
              source={{ uri: selectedEvent.image }}
              style={styles.image}
            />

            {/* WATERMARK */}
            <View style={styles.watermark}>
              <Text style={styles.watermarkText}>CliknShare</Text>
            </View>
          </View>

          {/* EVENT SELECTOR */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.eventSelector}
          >
            {EVENTS.map((event) => {
              const active = selectedEvent.id === event.id;
              return (
                <TouchableOpacity
                  key={event.id}
                  onPress={() => setSelectedEvent(event)}
                  style={[
                    styles.eventChip,
                    active && styles.eventChipActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.eventChipText,
                      active && styles.eventChipTextActive,
                    ]}
                  >
                    {event.name}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {/* EVENT INFO */}
          <View style={styles.eventInfo}>
            <Text style={styles.eventTitle}>{selectedEvent.name}</Text>
            <Text style={styles.eventSubtitle}>
              Select how you want to unlock this memory
            </Text>
          </View>

          {/* PRICING OPTIONS */}
          <View style={styles.pricingSection}>
            {PRICING_OPTIONS.map((item) => {
              const selected = selectedPlan === item.id;
              return (
                <TouchableOpacity
                  key={item.id}
                  activeOpacity={0.85}
                  onPress={() => setSelectedPlan(item.id)}
                  style={[
                    styles.priceCard,
                    selected && styles.priceCardSelected,
                  ]}
                >
                  <View>
                    <Text style={styles.priceTitle}>{item.title}</Text>
                    <Text style={styles.priceSubtitle}>
                      {item.subtitle}
                    </Text>
                  </View>

                  <Text
                    style={[
                      styles.priceAmount,
                      selected && styles.priceAmountSelected,
                    ]}
                  >
                    {item.price}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </ScrollView>

        {/* STICKY CTA */}
        <View style={[styles.stickyFooter, { bottom: BOTTOM_TAB_HEIGHT }]}>
          <TouchableOpacity activeOpacity={0.9} style={styles.buyButton}>
            <Text style={styles.buyButtonText}>Unlock Memories</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </MainLayout>
  );
};

export default PhotoPreviewScreen;

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  scrollContent: {
    paddingBottom: 160,
  },

  imageWrapper: {
    width: '100%',
    height: width * 1.25,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    overflow: 'hidden',
  },

  image: {
    width: '100%',
    height: '100%',
  },

  watermark: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    backgroundColor: 'rgba(0,0,0,0.45)',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 14,
  },

  watermarkText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
  },

  /* EVENT CHIPS */
  eventSelector: {
    paddingHorizontal: 16,
    paddingTop: 14,
    gap: 10,
  },

  eventChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#E0C8A8',
  },

  eventChipActive: {
    backgroundColor: '#7A3A00',
    borderColor: '#7A3A00',
  },

  eventChipText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#7A3A00',
  },

  eventChipTextActive: {
    color: '#FFF',
  },

  eventInfo: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },

  eventTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#7A3A00',
  },

  eventSubtitle: {
    marginTop: 4,
    fontSize: 14,
    color: '#9A5A1F',
  },

  pricingSection: {
    paddingHorizontal: 16,
    paddingTop: 20,
    gap: 12,
  },

  priceCard: {
    backgroundColor: '#FFF',
    borderRadius: 18,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 3,
    borderWidth: 1,
    borderColor: '#EEE',
  },

  priceCardSelected: {
    borderColor: '#FF6A00',
    backgroundColor: '#FFF2E6',
  },

  priceTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#7A3A00',
  },

  priceSubtitle: {
    fontSize: 12,
    color: '#9A5A1F',
    marginTop: 2,
  },

  priceAmount: {
    fontSize: 18,
    fontWeight: '800',
    color: '#7A3A00',
  },

  priceAmountSelected: {
    color: '#FF6A00',
  },

  stickyFooter: {
    position: 'absolute',
    left: 0,
    right: 0,
    padding: 16,
    backgroundColor: '#FFFFFFEE',
  },

  buyButton: {
    backgroundColor: '#FF6A00',
    borderRadius: 18,
    paddingVertical: 16,
    alignItems: 'center',
  },

  buyButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
});
