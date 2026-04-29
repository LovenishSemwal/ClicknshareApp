// import React, { useState, useRef } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   Animated,
//   Dimensions,
//   Image,
// } from 'react-native';
// import { useNavigation } from '@react-navigation/native';

// const { height, width } = Dimensions.get('window');
// const TAB_WIDTH = width / 4;

// const BottomNavbar = () => {
//   const navigation = useNavigation();

//   const slideAnim = useRef(new Animated.Value(height)).current;
//   const indicatorAnim = useRef(new Animated.Value(0)).current;

//   const [open, setOpen] = useState(false);
//   const [activeTab, setActiveTab] = useState(null);
//   const [activeIndex, setActiveIndex] = useState(0);

//   /* ---------- OPEN / CLOSE SHEET ---------- */
//   const openSheet = (tab, index) => {
//     setActiveTab(tab);
//     setActiveIndex(index);

//     Animated.spring(indicatorAnim, {
//       toValue: index * TAB_WIDTH,
//       useNativeDriver: false,
//     }).start();

//     setOpen(true);
//     Animated.timing(slideAnim, {
//       toValue: height * 0.45,
//       duration: 300,
//       useNativeDriver: false,
//     }).start();
//   };

//   const closeSheet = () => {
//     Animated.timing(slideAnim, {
//       toValue: height,
//       duration: 300,
//       useNativeDriver: false,
//     }).start(() => {
//       setOpen(false);
//       setActiveTab(null);
//     });
//   };

//   /* ---------- NAVIGATION ---------- */
//   const navigate = (route) => {
//     closeSheet();
//     navigation.navigate(route);
//   };

//   /* ---------- SHEET CONTENT ---------- */
//   const renderSheetContent = () => {
//     switch (activeTab) {
//       case 'home':
//         return (
//           <>
//             <TouchableOpacity style={styles.sheetItem} onPress={() => navigate('HomeDashboard')}>
//               <Text style={styles.menuItem}>Home Dashboard</Text>
//             </TouchableOpacity>

//             <TouchableOpacity style={styles.sheetItem} onPress={() => navigate('SchoolDashboard')}>
//               <Text style={styles.menuItem}>School Dashboard</Text>
//             </TouchableOpacity>
//           </>

//         );

//       case 'moments':
//         return (
//           <>
//             <TouchableOpacity style={styles.sheetItem} onPress={() => navigate('MomentsGrid')}>
//               <Text style={styles.menuItem}>Moments Grid</Text>
//             </TouchableOpacity>

//             <TouchableOpacity style={styles.sheetItem} onPress={() => navigate('PhotoPreview')}>
//               <Text style={styles.menuItem}>Photo Preview / Purchase</Text>
//             </TouchableOpacity>
//           </>
//         );

//       case 'live':
//         return (
//           <>
//             <TouchableOpacity style={styles.sheetItem} onPress={() => navigate('LiveEvent')}>
//               <Text style={styles.menuItem}>Live Event</Text>
//             </TouchableOpacity>

//             <TouchableOpacity style={styles.sheetItem} onPress={() => navigate('RecordedEvents')}>
//               <Text style={styles.menuItem}>Recorded Events</Text>
//             </TouchableOpacity>
//           </>
//         );

//       case 'profile':
//         return (
//           <>
//             <TouchableOpacity style={styles.sheetItem} onPress={() => navigate('Profile')}>
//               <Text style={styles.menuItem}>Profile</Text>
//             </TouchableOpacity>

//             <TouchableOpacity style={styles.sheetItem} onPress={() => navigate('Privacy')}>
//               <Text style={styles.menuItem}>Face Data & Privacy</Text>
//             </TouchableOpacity>

//             <TouchableOpacity style={styles.sheetItem} onPress={() => navigate('DeleteConfirmation')}>
//               <Text style={styles.menuItem}>Delete Account</Text>
//             </TouchableOpacity>
//           </>
//         );

//       default:
//         return null;
//     }
//   };

//   return (
//     <>
//       {/* Overlay */}
//       {open && <TouchableOpacity style={styles.overlay} onPress={closeSheet} />}

//       {/* Bottom Sheet */}
//       <Animated.View style={[styles.bottomSheet, { top: slideAnim }]}>
//         {renderSheetContent()}
//       </Animated.View>

//       {/* Bottom Navbar */}
//       <View style={styles.navbar}>
//         <Animated.View style={[styles.indicator, { left: indicatorAnim }]} />

//         <TouchableOpacity style={styles.navItem} onPress={() => openSheet('home', 0)}>
//           <Image source={require('../assets/icon/home.png')} style={styles.icon} />
//           <Text style={[styles.label, activeIndex === 0 && styles.active]}>Home</Text>
//         </TouchableOpacity>

//         <TouchableOpacity style={styles.navItem} onPress={() => openSheet('moments', 1)}>
//           <Image source={require('../assets/icon/events.png')} style={styles.icon} />
//           <Text style={[styles.label, activeIndex === 1 && styles.active]}>My Moments</Text>
//         </TouchableOpacity>

//         <TouchableOpacity style={styles.navItem} onPress={() => openSheet('live', 2)}>
//           <Image source={require('../assets/icon/live.png')} style={styles.icon} />
//           <Text style={[styles.label, activeIndex === 2 && styles.active]}>Live</Text>
//         </TouchableOpacity>

//         <TouchableOpacity style={styles.navItem} onPress={() => openSheet('profile', 3)}>
//           <Image source={require('../assets/icon/account.png')} style={styles.icon} />
//           <Text style={[styles.label, activeIndex === 3 && styles.active]}>Profile</Text>
//         </TouchableOpacity>
//       </View>
//     </>
//   );
// };

// export default BottomNavbar;

// /* ---------- STYLES ---------- */
// const styles = StyleSheet.create({
//   navbar: {
//     position: 'absolute',
//     bottom: 0,
//     height: 65,
//     width: '100%',
//     flexDirection: 'row',
//     backgroundColor: '#fff',
//     borderTopWidth: 0.5,
//     borderColor: '#ccc',
//     justifyContent: 'space-around',
//     alignItems: 'center',
//   },
//   navItem: {
//     alignItems: 'center',
//     width: TAB_WIDTH,
//   },
//   icon: {
//     width: 22,
//     height: 22,
//   },
//   label: {
//     fontSize: 10,
//     marginTop: 4,
//     color: '#777',
//   },
//   active: {
//     color: '#000',
//     fontWeight: '600',
//   },
//   indicator: {
//     position: 'absolute',
//     bottom: 0,
//     width: TAB_WIDTH,
//     height: 3,
//     backgroundColor: '#000',
//     borderRadius: 10,
//   },
//   overlay: {
//     position: 'absolute',
//     height: '100%',
//     width: '100%',
//     backgroundColor: 'rgba(0,0,0,0.3)',
//   },
//   bottomSheet: {
//     position: 'absolute',
//     left: 0,
//     right: 0,
//     height: height * 0.55,
//     backgroundColor: '#fff',
//     borderTopLeftRadius: 20,
//     borderTopRightRadius: 20,
//     padding: 20,
//   },
//   sheetItem: {
//     paddingVertical: 14,
//   },
//   menuItem: {
//     fontSize: 18,
//   },
// });

import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
  Image,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';

const { height, width } = Dimensions.get('window');
const TAB_WIDTH = width / 4;

const BottomNavbar = () => {
  const navigation = useNavigation();

  const slideAnim = useRef(new Animated.Value(height)).current;
  const indicatorAnim = useRef(new Animated.Value(0)).current;

  const [open, setOpen] = useState(false);
  const [activeTab, setActiveTab] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);

  /* ---------- OPEN / CLOSE SHEET ---------- */
  const openSheet = (tab, index) => {
    setActiveTab(tab);
    setActiveIndex(index);

    Animated.spring(indicatorAnim, {
      toValue: index * TAB_WIDTH,
      useNativeDriver: false,
    }).start();

    setOpen(true);
    Animated.timing(slideAnim, {
      toValue: height * 0.45,
      duration: 300,
      useNativeDriver: false,
    }).start();
  };

  const closeSheet = () => {
    Animated.timing(slideAnim, {
      toValue: height,
      duration: 300,
      useNativeDriver: false,
    }).start(() => {
      setOpen(false);
      setActiveTab(null);
    });
  };

  /* ---------- NAVIGATION ---------- */
  const navigate = (route) => {
    closeSheet();
    navigation.navigate(route);
  };

  /* ---------- SHEET CONTENT ---------- */
  const renderSheetContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <>
            <SheetItem label="Home Dashboard" onPress={() => navigate('HomeDashboard')} />
            <SheetItem label="School Dashboard" onPress={() => navigate('SchoolDashboard')} />
          </>
        );

      case 'moments':
        return (
          <>
            <SheetItem label="Moments Grid" onPress={() => navigate('MomentsGrid')} />
            <SheetItem label="Photo Preview / Purchase" onPress={() => navigate('PhotoPreview')} />
          </>
        );

      case 'live':
        return (
          <>
            <SheetItem label="Live Event" onPress={() => navigate('LiveEvent')} />
            <SheetItem label="Recorded Events" onPress={() => navigate('RecordedEvents')} />
          </>
        );

      case 'profile':
        return (
          <>
            <SheetItem label="Profile" onPress={() => navigate('Profile')} />
            <SheetItem label="Face Data & Privacy" onPress={() => navigate('Privacy')} />
            <SheetItem label="Delete Account" danger onPress={() => navigate('DeleteConfirmation')} />
          </>
        );

      default:
        return null;
    }
  };

  return (
    <>
      {/* Overlay */}
      {open && <TouchableOpacity style={styles.overlay} onPress={closeSheet} />}

      {/* Bottom Sheet */}
      <Animated.View style={[styles.bottomSheet, { top: slideAnim }]}>
        <LinearGradient
          colors={['#FFE5CC', '#FFB366', '#FF8C1A']}
          style={styles.sheetGradient}
        >
          {/* Handle */}
          <View style={styles.handle} />

          {renderSheetContent()}
        </LinearGradient>
      </Animated.View>

      {/* Bottom Navbar */}
      <View style={styles.navbar}>
        <Animated.View style={[styles.indicator, { left: indicatorAnim }]}>
          <LinearGradient
            colors={['#FF6A00', '#FF8C1A']}
            style={{ flex: 1, borderRadius: 10 }}
          />
        </Animated.View>

        <NavItem
          icon={require('../assets/icon/home.png')}
          label="Home"
          active={activeIndex === 0}
          onPress={() => openSheet('home', 0)}
        />

        <NavItem
          icon={require('../assets/icon/events.png')}
          label="My Moments"
          active={activeIndex === 1}
          onPress={() => openSheet('moments', 1)}
        />

        <NavItem
          icon={require('../assets/icon/live.png')}
          label="Live"
          active={activeIndex === 2}
          onPress={() => openSheet('live', 2)}
        />

        <NavItem
          icon={require('../assets/icon/account.png')}
          label="Profile"
          active={activeIndex === 3}
          onPress={() => openSheet('profile', 3)}
        />
      </View>
    </>
  );
};

export default BottomNavbar;

/* ---------- SMALL COMPONENTS ---------- */

const NavItem = ({ icon, label, active, onPress }) => (
  <TouchableOpacity style={styles.navItem} onPress={onPress}>
    <Image source={icon} style={[styles.icon, active && { tintColor: '#FF6A00' }]} />
    <Text style={[styles.label, active && styles.active]}>{label}</Text>
  </TouchableOpacity>
);

const SheetItem = ({ label, onPress, danger }) => (
  <TouchableOpacity style={styles.sheetItem} onPress={onPress}>
    <Text style={[styles.menuItem, danger && { color: '#C0392B' }]}>
      {label}
    </Text>
  </TouchableOpacity>
);

/* ---------- STYLES ---------- */
const styles = StyleSheet.create({
  navbar: {
    position: 'absolute',
    bottom: 0,
    // bottom: 10,
    marginHorizontal: 12,
    height: 68,
    width: width - 24,
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 20,
    justifyContent: 'space-around',
    alignItems: 'center',
    elevation: 12,
  },

  navItem: {
    alignItems: 'center',
    width: TAB_WIDTH,
  },

  icon: {
    width: 22,
    height: 22,
    tintColor: '#777',
  },

  label: {
    fontSize: 10,
    marginTop: 4,
    color: '#777',
  },

  active: {
    color: '#FF6A00',
    fontWeight: '600',
  },

  indicator: {
    position: 'absolute',
    bottom: 0,
    width: TAB_WIDTH,
    height: 3,
    borderRadius: 10,
  },

  overlay: {
    position: 'absolute',
    height: '100%',
    width: '100%',
    backgroundColor: 'rgba(0,0,0,0.35)',
  },

  bottomSheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: height * 0.55,
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    overflow: 'hidden',
  },

  sheetGradient: {
    flex: 1,
    paddingHorizontal: 22,
    paddingTop: 12,
  },

  handle: {
    width: 46,
    height: 5,
    backgroundColor: 'rgba(0,0,0,0.25)',
    borderRadius: 4,
    alignSelf: 'center',
    marginBottom: 18,
  },

  sheetItem: {
    backgroundColor: 'rgba(255,255,255,0.92)',
    paddingVertical: 16,
    paddingHorizontal: 18,
    borderRadius: 14,
    marginBottom: 12,
  },

  menuItem: {
    fontSize: 16,
    fontWeight: '600',
    color: '#7A3A00',
  },
});
