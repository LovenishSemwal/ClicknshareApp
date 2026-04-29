import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export default function TopProgressBar({ total, current }) {
  return (
    <View style={styles.container}>
      {Array.from({ length: total }).map((_, index) => (
        <View
          key={index}
          style={[
            styles.bar,
            {
              backgroundColor:
                index <= current ? '#FF6A00' : '#E0E0E0',
            },
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    position: 'absolute',
    top: 12,
    left: 16,
    right: 16,
    justifyContent: 'space-between',
  },
  bar: {
    height: 4,
    width: (width - 48) / 5,
    borderRadius: 2,
  },
});
