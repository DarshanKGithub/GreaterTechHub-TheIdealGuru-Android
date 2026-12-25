import React, { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Footer from '../components/Footer';

const serviceGroups = [
  {
    title: 'Learning and exams',
    items: [
      'English Language',
      'Schooling',
      'College Programs',
      'Competitive Coaching',
      'Certified Courses',
      'Talent Hunt',
      'Foreign Languages',
    ],
  },
  {
    title: 'Careers',
    items: [
      'Career counselling',
      'Internships',
      'Job information',
      'Job application packages',
    ],
  },
  {
    title: 'Admissions',
    items: ['Study in India', 'Study abroad', 'Education visa'],
  },
  {
    title: 'Health and wellness',
    items: [
      'Medical Counselling',
      'Yoga and Meditation',
      'Healing and Mental Health',
      'Hospital Membership',
    ],
  },
  {
    title: 'Events and travel',
    items: ['Events', 'Travel', 'Hotels'],
  },
  {
    title: 'Loans, shopping and offers',
    items: ['Bank Loans', 'iPhone Store', 'Offers'],
  },
];

export default function ServicesScreen({ service, onNavigate }) {
  const [activeTab, setActiveTab] = useState('All services');
  const tabs = ['All services', 'Offers', 'My service requests'];
  const isAllServices = service === 'All services';

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.hero}>
        <View style={styles.heroWarmBand} />
        <View style={styles.heroOrangeBand} />
        <Text style={styles.heroTitle}>{service}</Text>
      </View>

      <View style={styles.contentPanel}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabs}
        >
          {tabs.map(tab => (
            <Pressable
              key={tab}
              style={[
                styles.tab,
                activeTab === tab && styles.activeTab,
              ]}
              onPress={() => setActiveTab(tab)}
            >
              <Text
                style={[
                  styles.tabText,
                  activeTab === tab && styles.activeTabText,
                ]}
              >
                {tab}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        {isAllServices && activeTab === 'All services' ? (
          <View style={styles.serviceGroups}>
            {serviceGroups.map(group => (
              <View key={group.title} style={styles.serviceGroup}>
                <Text style={styles.groupTitle}>{group.title}</Text>
                {group.items.map(item => (
                  <Text key={item} style={styles.serviceName}>
                    {item}
                  </Text>
                ))}
              </View>
            ))}
          </View>
        ) : (
          <View style={styles.emptyState}>
            <View style={styles.emptyIcon}>
              <Text style={styles.minus}>−</Text>
            </View>
            <View style={styles.emptyContent}>
              <Text style={styles.emptyTitle}>No listings are available</Text>
              <Text style={styles.emptySubtitle}>
                Published listings will appear here.
              </Text>
            </View>
          </View>
        )}
      </View>

      <Footer onNavigate={onNavigate} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  hero: {
    minHeight: 152,
    marginHorizontal: 16,
    marginTop: 20,
    paddingHorizontal: 24,
    justifyContent: 'center',
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: '#27231F',
  },
  heroWarmBand: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    width: '62%',
    backgroundColor: '#573019',
  },
  heroOrangeBand: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    width: '30%',
    backgroundColor: '#9F3F00',
  },
  heroTitle: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: 'bold',
  },
  contentPanel: {
    marginHorizontal: 16,
    marginTop: 16,
    borderWidth: 1,
    borderColor: '#E7E1DC',
    borderRadius: 16,
    paddingHorizontal: 18,
    paddingBottom: 22,
    backgroundColor: '#FFFFFF',
  },
  tabs: {
    flexDirection: 'row',
    gap: 18,
    paddingTop: 20,
    paddingBottom: 16,
  },
  tab: {
    paddingBottom: 4,
    borderBottomWidth: 1,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: '#A94E00',
  },
  tabText: {
    color: '#A94E00',
    fontSize: 14,
  },
  activeTabText: {
    fontWeight: '600',
  },
  emptyState: {
    minHeight: 68,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderWidth: 1,
    borderColor: '#E7E1DC',
    borderRadius: 10,
    backgroundColor: '#F7F6F4',
  },
  emptyIcon: {
    width: 30,
    height: 30,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E7F0DA',
    marginRight: 10,
  },
  minus: {
    color: '#A94E00',
    fontSize: 21,
    lineHeight: 24,
  },
  emptyContent: {
    flex: 1,
  },
  emptyTitle: {
    color: '#222222',
    fontSize: 14,
    fontWeight: '700',
  },
  emptySubtitle: {
    color: '#777777',
    fontSize: 13,
    marginTop: 3,
  },
  serviceGroups: {
    gap: 18,
    paddingTop: 4,
  },
  serviceGroup: {
    flex: 1,
    minWidth: '45%',
  },
  groupTitle: {
    color: '#A94E00',
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 8,
  },
  serviceName: {
    color: '#444444',
    fontSize: 14,
    lineHeight: 28,
  },
});
