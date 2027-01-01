
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  useWindowDimensions,
} from 'react-native';

const programs = [
  {
    number: '01',
    title: 'English Language',
    description: 'Develop your spoken and written English.',
    link: 'Browse English courses',
  },
  {
    number: '02',
    title: 'Certified Courses',
    description: 'Build practical skills and work towards a certificate.',
    link: 'Browse certified courses',
  },
  {
    number: '03',
    title: 'Career Counselling',
    description: 'Talk through education and career choices with a counsellor.',
    link: 'Browse counselling',
  },
  {
    number: '04',
    title: 'Internships',
    description: 'Explore opportunities to gain practical work experience.',
    link: 'Browse internships',
  },
];

export default function FeaturedProgramsSection({ onNavigate }) {
  const { width } = useWindowDimensions();

  const columns = width >= 1100 ? 4 : width >= 650 ? 2 : 1;

  const horizontalPadding = 20;
  const gap = 20;

  const cardWidth =
    (width - horizontalPadding * 2 - gap * (columns - 1)) / columns;

  return (
    <View style={styles.container}>

      {/* Featured Programs Heading */}
      <Text style={styles.heading}>
        Featured programs
      </Text>

      <Text style={styles.subtitle}>
        New listings will appear here when published.
        Explore a category below.
      </Text>

      {/* Program Cards */}
      <View style={styles.programsContainer}>
        {programs.map((program) => (
          <View
            key={program.number}
            style={[styles.programCard, { width: cardWidth }]}
          >
            <Text style={styles.programNumber}>
              {program.number} / PROGRAM
            </Text>

            <Text style={styles.programTitle}>
              {program.title}
            </Text>

            <Text style={styles.programDescription}>
              {program.description}
            </Text>

            <Pressable
              style={styles.programLink}
              onPress={() =>
                onNavigate(
                  program.title === 'Career Counselling'
                    ? 'Career counselling'
                    : program.title
                )
              }
            >
              <Text style={styles.linkText}>
                {program.link} ↗
              </Text>
            </Pressable>
          </View>
        ))}
      </View>

      {/* Upcoming Events Section */}
      <View style={styles.eventsSection}>

        <Text style={styles.eyebrow}>
          STAY IN THE LOOP
        </Text>

        <View style={styles.eventsHeadingRow}>
          <Text style={styles.eventsHeading}>
            Upcoming events
          </Text>

          <Pressable
            onPress={() => onNavigate('Events')}
          >
            <Text style={styles.eventsLink}>
              Browse event tickets ↗
            </Text>
          </Pressable>
        </View>

        {/* Event Content Container */}
        
<View style={styles.eventContainer}>

  <View style={styles.eventIcon}>
    <Text style={styles.sparkle}>✦</Text>
  </View>

  <View style={styles.eventContent}>
    <Text style={styles.eventTitle}>
      Nothing scheduled just yet
    </Text>

    <Text style={styles.eventDescription}>
      New programs and events will show up here as soon as they're announced.
    </Text>
  </View>

</View>


      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 40,
  },

  heading: {
    fontSize: 35,
    fontFamily: 'serif',
    color: '#25221F',
    marginBottom: 18,
  },

  subtitle: {
    fontSize: 15,
    color: '#77736D',
    lineHeight: 24,
    marginBottom: 22,
  },

  programsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 20,
  },

  programCard: {
    borderWidth: 1,
    borderColor: '#DDDDDD',
    borderRadius: 15,
    padding: 25,
    minHeight: 250,
    backgroundColor: '#FFFFFF',
    justifyContent: 'flex-start',
  },

  programNumber: {
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 1,
    color: '#A34B0A',
    marginBottom: 15,
  },

  programTitle: {
    fontSize: 23,
    fontFamily: 'serif',
    color: '#25221F',
    minHeight: 5,
  },

  programDescription: {
    fontSize: 15,
    color: '#77736D',
    lineHeight: 23,
    marginTop: 12,
  },

  programLink: {
    marginTop: 12,
    paddingTop: 25,
  },

  linkText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#A34B0A',
  },

  eventsSection: {
    marginTop: 50,
  },

  eyebrow: {
    color: '#A34B0A',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 1.5,
    marginBottom: 12,
  },

  eventsHeadingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 25,
  },

  eventsHeading: {
    fontSize: 40,
    fontFamily: 'serif',
    color: '#25221F',
  },

  eventsLink: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#A34B0A',
  },

 
eventContainer: {
  minHeight: 138,
  borderWidth: 1,
  borderColor: '#DADADA',
  borderStyle: 'dashed',
  borderRadius: 15,
  paddingHorizontal: 28,
  paddingVertical: 25,
  flexDirection: 'row',
  alignItems: 'center',
  gap: 18,
  backgroundColor: '#FFFFFF',
},

eventIcon: {
  width: 53,
  height: 53,
  borderRadius: 13,
  backgroundColor: '#FFF0E5',
  justifyContent: 'center',
  alignItems: 'center',
},

sparkle: {
  fontSize: 23,
  color: '#25221F',
},

eventContent: {
  flex: 1,
  gap: 7,
},

eventTitle: {
  fontSize: 19,
  fontWeight: 'bold',
  color: '#25221F',
},

eventDescription: {
  fontSize: 16,
  color: '#77736D',
  lineHeight: 23,
},
});
