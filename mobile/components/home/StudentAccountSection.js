
import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  Pressable,
  useWindowDimensions,
} from 'react-native';

export default function StudentAccountSection() {
  const { width } = useWindowDimensions();
  const isMobile = width < 700;

  return (
    <View style={styles.wrapper}>

      <View
        style={[
          styles.container,
          isMobile && styles.mobileContainer,
        ]}
      >

        {/* Left Content */}
        <View style={styles.content}>

          <Text
            style={[
              styles.heading,
              isMobile && styles.mobileHeading,
            ]}
          >
            Start with a student account
          </Text>

          <Text style={styles.description}>
            Register to take the eligibility exam and begin
            membership onboarding.
          </Text>

        </View>

        {/* Create Account Button */}
        <Pressable
          style={styles.button}
          onPress={() => console.log('Create an account')}
        >
          <Text style={styles.buttonText}>
            Create an account
          </Text>

          <Text style={styles.arrow}>
            ↗
          </Text>
        </Pressable>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  wrapper: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 6,
    paddingVertical: 10,
  },

  container: {
    width: '100%',
    minHeight: 297,
    backgroundColor: '#25221F',
    borderRadius: 18,
    paddingHorizontal: 60,
    paddingVertical: 40,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 30,
  },

  content: {
    flex: 1,
    justifyContent: 'center',
  },

  heading: {
    fontSize: 50,
    lineHeight: 50,
    fontFamily: 'serif',
    color: '#FFFFFF',
    marginBottom: 12,
  },

  description: {
    fontSize: 15,
    lineHeight: 25,
    color: '#F1EFEC',
    maxWidth: 480,
  },

  button: {
    backgroundColor: '#F47700',
    paddingHorizontal: 23,
    paddingVertical: 19,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 15,
    flexShrink: 0,
  },

  buttonText: {
    color: '#25221F',
    fontSize: 15,
    fontWeight: 'bold',
  },

  arrow: {
    color: '#25221F',
    fontSize: 15,
    fontWeight: 'bold',
  },

  // Mobile responsive styles

  mobileContainer: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    paddingHorizontal: 25,
    paddingVertical: 40,
    minHeight: 0,
    gap: 25,
  },

  mobileHeading: {
    fontSize: 38,
    lineHeight: 46,
  },

});
