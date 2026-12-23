
import React from 'react';
import {
  View,
  Image,
  Pressable,
  Text,
  StyleSheet,
} from 'react-native';

export default function Header({ onMenuPress }) {
  return (
    <View style={styles.header}>
      <Image
        source={require('../assets/images/logo.png')}
        style={styles.logo}
        resizeMode="contain"
      />

      <Pressable onPress={onMenuPress} style={styles.menuButton}>
        <Text style={styles.menuIcon}>☰</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    height: 75,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  logo: {
    width: 190,
    height: 55,
  },

  menuButton: {
    padding: 8,
  },

  menuIcon: {
    fontSize: 28,
    color: '#25221F',
  },
});
