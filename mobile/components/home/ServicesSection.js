
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  useWindowDimensions,
} from 'react-native';

const serviceCategories = [
  {
    number: '01',
    title: 'Learning and exams',
    services: [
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
    number: '02',
    title: 'Careers',
    services: [
      'Career counselling',
      'Internships',
      'Job information',
      'Job application packages',
    ],
  },
  {
    number: '03',
    title: 'Admissions',
    services: [
      'Study in India',
      'Study abroad',
      'Education visa',
    ],
  },
  {
    number: '04',
    title: 'Health and wellness',
    services: [
      'Medical Counselling',
      'Yoga and Meditation',
      'Healing and Mental Health',
      'Hospital Membership',
    ],
  },
  {
    number: '05',
    title: 'Events and travel',
    services: [
      'Events',
      'Travel',
      'Hotels',
    ],
  },
  {
    number: '06',
    title: 'Loans, shopping and offers',
    services: [
      'Bank Loans',
      'iPhone Store',
      'Offers',
    ],
  },
];

export default function ServicesSection({ onNavigate }) {
  const { width } = useWindowDimensions();

  const columns = width >= 900 ? 3 : width >= 600 ? 2 : 1;

  const cardWidth =
    columns === 3 ? '31.5%' : columns === 2 ? '48%' : '100%';

  return (
    <View style={styles.container}>
      <View style={styles.headingRow}>
        <Text style={styles.heading}>Explore our services</Text>

        <TouchableOpacity onPress={() => onNavigate('All services')}>
          <Text style={styles.viewAll}>View all services ↗</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.cardsContainer}>
        {serviceCategories.map((category) => (
          <View
            key={category.number}
            style={[styles.card, { width: cardWidth }]}
          >
            <View style={styles.cardHeading}>
              <Text style={styles.number}>{category.number}</Text>
              <Text style={styles.cardTitle}>{category.title}</Text>
            </View>

            <View style={styles.divider} />

            {category.services.map((service) => (
              <TouchableOpacity
                key={service}
                style={styles.serviceRow}
                activeOpacity={0.7}
                onPress={() => onNavigate(service)}
              >
                <Text style={styles.serviceText}>{service}</Text>
                <Text style={styles.arrow}>↗</Text>
              </TouchableOpacity>
            ))}
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingTop: 30,
    paddingBottom: 40,
    backgroundColor: '#FFFFFF',
  },

  headingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
    flexWrap: 'wrap',
  },

  heading: {
    fontSize: 34,
    color: '#25221E',
    fontFamily: 'serif',
    marginBottom: 10,
  },

  viewAll: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#A34B0A',
  },

  cardsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 20,
  },

  card: {
    borderWidth: 1,
    borderColor: '#DDDDDD',
    borderRadius: 15,
    padding: 20,
    minHeight: 230,
    backgroundColor: '#FFFFFF',
  },

  cardHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 15,
  },

  number: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#A34B0A',
  },

  cardTitle: {
    fontSize: 22,
    color: '#25221E',
    fontFamily: 'serif',
    flexShrink: 1,
  },

  divider: {
    height: 1,
    backgroundColor: '#E5E5E5',
    marginBottom: 10,
  },

  serviceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },

  serviceText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#393939',
    flexShrink: 1,
  },

  arrow: {
    fontSize: 16,
    color: '#514A40',
    marginLeft: 8,
  },
});
