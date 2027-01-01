
import React from 'react';
import {
  View,
  Image,
  Pressable,
  Text,
  StyleSheet,
} from 'react-native';

export default function Header({
  onMenuPress,
  onBackPress,
  showBack = false,
  showMenu = true,
}) {
  return (
    <View style={styles.header}>
      <View style={styles.brand}>
        {showBack && (
          <Pressable
            onPress={onBackPress}
            style={styles.backButton}
            accessibilityRole="button"
            accessibilityLabel="Go to home"
          >
            <Text style={styles.backIcon}>←</Text>
          </Pressable>
        )}

        <Image
          source={require('../assets/images/logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      {showMenu && (
        <Pressable
          onPress={onMenuPress}
          style={styles.menuButton}
          accessibilityRole="button"
          accessibilityLabel="Open menu"
        >
          <Text style={styles.menuIcon}>☰</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    height: 75,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },

  backButton: {
    width: 54,
    height: 54,
    borderWidth: 1,
    borderColor: '#E5DED8',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  backIcon: {
    color: '#25221F',
    fontSize: 28,
    lineHeight: 32,
  },

  logo: {
    width: 170,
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
