import React, { useRef, useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import Footer from '../components/Footer';

const people = [
  {
    initials: 'AJ',
    role: 'FOUNDER & CEO',
    name: 'Er. Ankit Jain Nayak',
    image: require('../assets/images/ankit-jain-nayak.png'),
  },
  {
    initials: 'NT',
    role: 'CO-FOUNDER & MANAGING DIRECTOR',
    name: 'Mrs. Nidhi Tomar',
    image: require('../assets/images/nidhi-tomar.png'),
  },
  {
    initials: 'SJ',
    role: 'DIRECTOR OF RELATIONSHIP & MANAGEMENT',
    name: 'Dr. Shruti Jain',
    image: require('../assets/images/shruti-jain.png'),
  },
  {
    initials: 'RJ',
    role: 'DIRECTOR OF ACADEMICS',
    name: 'Dr. Ritesh Jain',
    image: require('../assets/images/ritesh-jain.png'),
  },
  {
    initials: 'RJ',
    role: 'LEGAL HEAD',
    name: 'Advocate Roshiva Jain',
    image: require('../assets/images/roshiva-jain.png'),
  },
  {
    initials: 'RJ',
    role: 'AUDITOR',
    name: 'CA Ranu Jain',
    image: require('../assets/images/ranu-jain.png'),
  },
  {
    initials: 'DJ',
    role: 'DIRECTOR OF EDUCATION, MUMBAI',
    name: 'Mrs. Deepshikha Jain',
    image: require('../assets/images/deepshikha-jain.png'),
  },
  {
    initials: 'RJ',
    role: 'ASSISTANT DIRECTOR OF NEUROSCIENCE, BANGALORE',
    name: 'Mrs. Ruby Jain',
    image: require('../assets/images/ruby-jain.png'),
  },
  {
    initials: 'AJ',
    role: 'DIRECTOR OF HEALTH',
    name: 'Dr. Alpana Manish Jain',
    image: require('../assets/images/alpana-jain.png'),
  },
];

const idealsProfiles = [
  {
    initials: 'NJ',
    role: 'FORMER CHAIRMAN, NCMEI',
    name: 'Dr. Justice Narendra Kumar Jain (Retd.)',
    image: require('../assets/images/narendra-kumar-jain.png'),
  },
  {
    initials: 'PJ',
    role: 'FORMER DGP, HINDI POET AND SOCIAL WORKER',
    name: 'Mr. Pawan Kumar Jain',
    image: require('../assets/images/pawan-kumar-jain.png'),
  },
  {
    initials: 'RJ',
    role: 'FORMER INDIAN POLICE SERVICE OFFICER',
    name: 'Mr. Rakesh Jain',
    image: require('../assets/images/rakesh-jain.png'),
  },
  {
    initials: 'CJ',
    role: 'DENTAL SURGEON, UDAIPURA, RAISEN',
    name: 'Dr. Chandni Jain',
    image: require('../assets/images/chandni-jain.png'),
  },
  {
    initials: 'MS',
    role: 'VETERINARY PROFESSIONAL, AMBAH',
    name: 'Dr. Mayank Sharma',
    image: require('../assets/images/mayank-sharma.png'),
  },
];

export default function AboutUsScreen({ onNavigate }) {
  const { width } = useWindowDimensions();
  const isWide = width >= 760;
  const [biographyExpanded, setBiographyExpanded] = useState(false);
  const scrollRef = useRef(null);
  const purposeOffset = useRef(0);
  const peopleOffset = useRef(0);

  return (
    <ScrollView
      ref={scrollRef}
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={[styles.hero, isWide && styles.heroWide]}>
        <View style={[styles.heroCopy, isWide && styles.heroCopyWide]}>
          <Text style={styles.eyebrow}>ABOUT US</Text>
          <Text style={styles.heroTitle}>
            Building paths to{' '}
            <Text style={styles.orangeText}>possibility.</Text>
          </Text>
          <Text style={styles.heroSubtitle}>
            Education, skills and career guidance for every next step.
          </Text>
          <Text style={styles.heroDescription}>
            The Ideal Guru brings learning, technology and professional
            guidance together to help students and professionals shape
            their futures.
          </Text>
          <View style={styles.heroLinks}>
            <Pressable
              accessibilityRole="button"
              onPress={() =>
                scrollRef.current?.scrollTo({
                  y: peopleOffset.current,
                  animated: true,
                })
              }
              style={styles.primaryLink}
            >
              <Text style={styles.primaryLinkText}>Meet the leadership  ↓</Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              onPress={() =>
                scrollRef.current?.scrollTo({
                  y: purposeOffset.current,
                  animated: true,
                })
              }
              style={styles.secondaryLink}
            >
              <Text style={styles.secondaryLinkText}>Our ideals  ↓</Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.founderPanel}>
          <View style={styles.founderRingOuter}>
            <View style={styles.founderRingInner}>
              <Image
                source={require('../assets/images/ankit-jain-nayak.png')}
                style={styles.founderPortrait}
                resizeMode="contain"
                accessibilityLabel="Er. Ankit Jain Nayak"
              />
            </View>
          </View>
          <Text style={styles.founderRole}>FOUNDER & CEO</Text>
          <Text style={styles.founderName}>Er. Ankit Jain Nayak</Text>
        </View>
      </View>

      <View
        style={styles.purposeSection}
        onLayout={event => {
          purposeOffset.current = event.nativeEvent.layout.y;
        }}
      >
        <Text style={styles.sectionEyebrow}>OUR PURPOSE</Text>
        <Text style={styles.sectionTitle}>What guides us</Text>
        <View style={[styles.idealCards, isWide && styles.idealCardsWide]}>
          <View style={[styles.idealCard, styles.visionCard]}>
            <Text style={styles.numberBadge}>01</Text>
            <Text style={styles.cardTitle}>Our vision</Text>
            <Text style={styles.cardDescription}>
              Build an integrated platform that empowers students and
              professionals through knowledge, skills, innovation and
              career opportunities.
            </Text>
            <Text style={styles.watermark}>✓</Text>
          </View>
          <View style={[styles.idealCard, styles.focusCard]}>
            <Text style={styles.numberBadge}>02</Text>
            <Text style={styles.cardTitle}>Our focus</Text>
            <Text style={styles.cardDescription}>
              Connect education and practical experience with career
              counselling, professional development, internships and
              employment opportunities.
            </Text>
            <Text style={styles.watermark}>✓</Text>
          </View>
        </View>
      </View>

      <View
        style={styles.peopleSection}
        onLayout={event => {
          peopleOffset.current = event.nativeEvent.layout.y;
        }}
      >
        <Text style={styles.sectionEyebrow}>OUR PEOPLE</Text>
        <View style={[styles.peopleHeadingRow, isWide && styles.peopleHeadingWide]}>
          <Text style={styles.sectionTitle}>Meet the leadership</Text>
          <Text style={styles.peopleIntro}>
            Explore the experience, work and vision of the people behind
            The Ideal Guru.
          </Text>
        </View>
        <View style={[styles.peopleGrid, isWide && styles.peopleGridWide]}>
          {people.map(person => (
            <View
              key={person.name}
              style={[styles.personCard, isWide && styles.personCardWide]}
            >
              <View style={styles.personPortrait}>
                {person.image ? (
                  <Image
                    source={person.image}
                    style={styles.personImage}
                    resizeMode="contain"
                    accessibilityLabel={person.name}
                  />
                ) : (
                  <Text style={styles.personInitials}>{person.initials}</Text>
                )}
              </View>
              <View style={styles.personDetails}>
                <Text style={styles.personRole}>{person.role}</Text>
                <Text style={styles.personName}>{person.name}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.idealsSection}>
        <Text style={styles.sectionEyebrow}>
          PROFILES IN SERVICE AND ACHIEVEMENT
        </Text>
        <View style={[styles.peopleHeadingRow, isWide && styles.peopleHeadingWide]}>
          <Text style={styles.sectionTitle}>Our ideals</Text>
          <Text style={styles.peopleIntro}>
            Explore the professional journeys and contributions featured
            in Our ideals.
          </Text>
        </View>
        <View style={[styles.peopleGrid, isWide && styles.peopleGridWide]}>
          {idealsProfiles.map(person => (
            <View
              key={person.name}
              style={[styles.personCard, isWide && styles.personCardWide]}
            >
              <View style={styles.personPortrait}>
                {person.image ? (
                  <Image
                    source={person.image}
                    style={styles.personImage}
                    resizeMode="contain"
                    accessibilityLabel={person.name}
                  />
                ) : (
                  <Text style={styles.personInitials}>{person.initials}</Text>
                )}
              </View>
              <View style={styles.personDetails}>
                <Text style={styles.personRole}>{person.role}</Text>
                <Text style={styles.personName}>{person.name}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.profileSection}>
        <Text style={styles.sectionEyebrow}>FEATURED INTRODUCTION</Text>
        <Text style={styles.sectionTitle}>Professional profile</Text>
        <View style={[styles.profileCard, isWide && styles.profileCardWide]}>
          <View
            style={[
              styles.featurePortrait,
              isWide && styles.featurePortraitWide,
            ]}
          >
            <Image
              source={require('../assets/images/riya-jain-office.jpeg')}
              style={styles.personImage}
              resizeMode="contain"
              accessibilityLabel="Riya Jain"
            />
          </View>
          <View style={styles.profileDetails}>
            <Text style={styles.personRole}>
              SECTION OFFICER, DELHI JAL BOARD
            </Text>
            <Text style={styles.personName}>Riya Jain</Text>
            <View style={styles.profileDivider} />
            <Pressable
              style={styles.biographyButton}
              accessibilityRole="button"
              accessibilityState={{ expanded: biographyExpanded }}
              onPress={() =>
                setBiographyExpanded(expanded => !expanded)
              }
            >
            </Pressable>
            {biographyExpanded && (
              <Text style={styles.biographyPlaceholder}>
                Biography will be added when you provide the text.
              </Text>
            )}
          </View>
        </View>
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
  content: {
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  hero: {
    overflow: 'hidden',
    borderRadius: 18,
    backgroundColor: '#25221F',
  },
  heroWide: {
    flexDirection: 'row',
    minHeight: 570,
  },
  heroCopy: {
    paddingHorizontal: 27,
    paddingVertical: 35,
  },
  heroCopyWide: {
    flex: 1.2,
    justifyContent: 'center',
    paddingHorizontal: 70,
    paddingVertical: 55,
  },
  eyebrow: {
    color: '#FF8A32',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.4,
    marginBottom: 20,
  },
  heroTitle: {
    color: '#FFFFFF',
    fontSize: 43,
    lineHeight: 48,
    fontWeight: '800',
  },
  orangeText: {
    color: '#FF7417',
  },
  heroSubtitle: {
    color: '#FFFFFF',
    fontSize: 21,
    lineHeight: 29,
    fontWeight: '700',
    marginTop: 8,
  },
  heroDescription: {
    color: '#E5E0DB',
    fontSize: 15,
    lineHeight: 24,
    marginTop: 18,
  },
  heroLinks: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 16,
    marginTop: 24,
  },
  primaryLink: {
    backgroundColor: '#FF7417',
    borderRadius: 8,
    paddingHorizontal: 17,
    paddingVertical: 13,
  },
  primaryLinkText: {
    color: '#25221F',
    fontSize: 14,
    fontWeight: '800',
  },
  secondaryLink: {
    paddingVertical: 12,
  },
  secondaryLinkText: {
    color: '#F3E7DF',
    fontSize: 14,
    fontWeight: '700',
  },
  founderPanel: {
    minHeight: 340,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 28,
    paddingHorizontal: 20,
    backgroundColor: '#5A2D17',
  },
  founderRingOuter: {
    width: 240,
    height: 240,
    borderRadius: 120,
    borderWidth: 1,
    borderColor: 'rgba(255, 180, 115, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  founderRingInner: {
    width: 190,
    height: 190,
    borderRadius: 95,
    borderWidth: 1,
    borderColor: 'rgba(255, 180, 115, 0.38)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  founderPortrait: {
    width: 132,
    height: 166,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#D98A4C',
    backgroundColor: '#E2B18A',
  },
  founderRole: {
    color: '#F8C99E',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.2,
    marginTop: 15,
  },
  founderName: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
    marginTop: 5,
    textAlign: 'center',
  },
  purposeSection: {
    paddingTop: 48,
    paddingBottom: 46,
  },
  sectionEyebrow: {
    color: '#A94E00',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.2,
    marginBottom: 12,
  },
  sectionTitle: {
    color: '#292623',
    fontSize: 36,
    lineHeight: 42,
    fontWeight: '800',
    marginBottom: 20,
  },
  idealCards: {
    gap: 14,
  },
  idealCardsWide: {
    flexDirection: 'row',
  },
  idealCard: {
    flex: 1,
    minHeight: 208,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E9DDD2',
    padding: 22,
    overflow: 'hidden',
  },
  visionCard: {
    backgroundColor: '#FFF7F0',
  },
  focusCard: {
    backgroundColor: '#F6F4F2',
  },
  numberBadge: {
    color: '#A94E00',
    backgroundColor: '#FFE1C9',
    overflow: 'hidden',
    width: 35,
    height: 35,
    borderRadius: 18,
    textAlign: 'center',
    textAlignVertical: 'center',
    fontSize: 12,
    fontWeight: '800',
    paddingTop: 10,
  },
  cardTitle: {
    color: '#292623',
    fontSize: 20,
    fontWeight: '800',
    marginTop: 15,
    marginBottom: 8,
  },
  cardDescription: {
    color: '#625B55',
    fontSize: 14,
    lineHeight: 22,
    paddingRight: 7,
  },
  watermark: {
    position: 'absolute',
    bottom: 1,
    right: 18,
    color: 'rgba(169, 78, 0, 0.1)',
    fontSize: 82,
    fontWeight: '800',
  },
  peopleSection: {
    borderTopWidth: 1,
    borderTopColor: '#E7DFD8',
    paddingTop: 42,
    paddingBottom: 28,
  },
  idealsSection: {
    borderTopWidth: 1,
    borderTopColor: '#E7DFD8',
    paddingTop: 42,
    paddingBottom: 28,
  },
  profileSection: {
    borderTopWidth: 1,
    borderTopColor: '#E7DFD8',
    paddingTop: 42,
    paddingBottom: 28,
  },
  profileCard: {
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E8E1DC',
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
  },
  profileCardWide: {
    flexDirection: 'row',
    alignItems: 'stretch',
  },
  featurePortrait: {
    width: '100%',
    height: 360,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F3E5D9',
  },
  featurePortraitWide: {
    width: '30%',
    height: 320,
  },
  profileDetails: {
    flex: 1,
    padding: 22,
    justifyContent: 'center',
  },
  profileDivider: {
    height: 1,
    backgroundColor: '#E8E1DC',
    marginTop: 20,
  },
  biographyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 15,
  },
  biographyButtonText: {
    color: '#A94E00',
    fontSize: 15,
    fontWeight: '700',
  },
  biographyArrow: {
    color: '#A94E00',
    fontSize: 20,
  },
  biographyPlaceholder: {
    color: '#776E67',
    fontSize: 14,
    lineHeight: 22,
    paddingTop: 14,
  },
  peopleHeadingRow: {
    marginBottom: 18,
  },
  peopleHeadingWide: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  peopleIntro: {
    color: '#776E67',
    fontSize: 14,
    lineHeight: 22,
    maxWidth: 330,
    marginTop: 2,
  },
  peopleGrid: {
    gap: 16,
  },
  peopleGridWide: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  personCard: {
    overflow: 'hidden',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E8E1DC',
    backgroundColor: '#FFFFFF',
  },
  personCardWide: {
    width: '31.8%',
  },
  personPortrait: {
    height: 280,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F3E5D9',
  },
  personImage: {
    width: '100%',
    height: '100%',
  },
  personInitials: {
    color: '#A94E00',
    fontSize: 54,
    fontWeight: '700',
  },
  personDetails: {
    padding: 18,
  },
  personRole: {
    color: '#A94E00',
    fontSize: 10,
    lineHeight: 15,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  personName: {
    color: '#292623',
    fontSize: 20,
    fontWeight: '800',
    marginTop: 9,
  },
});
