
import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import ServicesSection from '../components/home/ServicesSection';

export default function HomeScreen() {
  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <ServicesSection />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
});
