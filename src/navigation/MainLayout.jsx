// import React from 'react';
// import { View, StyleSheet } from 'react-native';
// import BottomNavbar from '../../components/BottomNavbar';

// export default function MainLayout({ children }) {
//   return (
//     <View style={styles.container}>
//       <View style={styles.content}>{children}</View>
//       <BottomNavbar />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
//   content: {
//     flex: 1,
//   },
// });

import React from 'react';
import { View, StyleSheet } from 'react-native';
import ScreenWrapper from '../../components/ScreenWrapper';
import BottomNavbar from '../../components/BottomNavbar';

const NAVBAR_HEIGHT = 68;

export default function MainLayout({ children }) {
  return (
    <ScreenWrapper bottom backgroundColor="#FFE5CC">
      <View style={[styles.content, { paddingBottom: NAVBAR_HEIGHT }]}>
        {children}
      </View>
      <BottomNavbar />
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
  },
});
