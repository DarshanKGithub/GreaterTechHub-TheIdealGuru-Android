
import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';

export default function CustomButton({ title, onPress, outline = false }) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.button, outline && styles.outline]}
    >
      <Text style={[styles.text, outline && styles.outlineText]}>
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#F58220',
    paddingVertical: 14,
    paddingHorizontal: 22,
    borderRadius: 5,
    alignItems: 'center',
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#F58220',
  },
  text: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
  outlineText: {
    color: '#F58220',
  },
});
