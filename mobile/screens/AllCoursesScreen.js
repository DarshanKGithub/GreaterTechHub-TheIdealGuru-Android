
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ImageBackground,
} from 'react-native';
import Footer from '../components/Footer';

const subjectAreas = [
  'All subject areas',
  'English Language',
  'Certified Courses',
  'Talent Hunt',
];

const AllCoursesScreen = ({
  courses = [],
  selectedSubject = 'All subject areas',
  onTabChange,
  onNavigate,
}) => {
  const [activeTab, setActiveTab] = useState('Course catalog');
  const [currentSubject, setCurrentSubject] = useState(selectedSubject);
  const [dropdownVisible, setDropdownVisible] = useState(false);

  useEffect(() => {
    setCurrentSubject(selectedSubject);
  }, [selectedSubject]);

  const tabs = ['Course catalog', 'My learning', 'Dashboard'];

  const filteredCourses = courses.filter(course =>
    currentSubject === 'All subject areas' ||
    course.subject === currentSubject
  );

  const handleTabPress = (tab) => {
    setActiveTab(tab);
    if (onTabChange) onTabChange(tab);
  };

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* Course Hero */}
      <ImageBackground
        source={require('../assets/images/hero-library2.jpg')}
        style={styles.hero}
        imageStyle={styles.heroImage}
      >
        <View style={styles.overlay} />

        <View style={styles.heroContent}>
          <Text style={styles.heroTitle}>Course catalog</Text>
          <Text style={styles.heroSubtitle}>
            Find published courses by subject area, language,
            or exam category.
          </Text>
        </View>
      </ImageBackground>

      {/* Navigation Tabs */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.tabsContainer}
      >
        {tabs.map(tab => (
          <TouchableOpacity
            key={tab}
            style={[
              styles.tab,
              activeTab === tab && styles.activeTab,
            ]}
            onPress={() => handleTabPress(tab)}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === tab && styles.activeTabText,
              ]}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Subject Filter */}
      <View style={styles.filterSection}>
        <Text style={styles.filterLabel}>Subject area</Text>

        <TouchableOpacity
          style={styles.dropdown}
          onPress={() => setDropdownVisible(!dropdownVisible)}
        >
          <Text style={styles.dropdownText}>
            {currentSubject}
          </Text>
          <Text style={styles.arrow}>⌄</Text>
        </TouchableOpacity>

        {dropdownVisible && (
          <View style={styles.dropdownOptions}>
            {subjectAreas.map(subject => (
              <TouchableOpacity
                key={subject}
                style={styles.option}
                onPress={() => {
                  setCurrentSubject(subject);
                  setDropdownVisible(false);
                }}
              >
                <Text style={styles.optionText}>{subject}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View>

      {/* Course List / Empty State */}
      <View style={styles.courseSection}>
        {filteredCourses.length > 0 ? (
          filteredCourses.map((course, index) => (
            <View key={course.id || index} style={styles.courseCard}>
              <Text style={styles.courseTitle}>
                {course.title}
              </Text>
              <Text style={styles.courseDescription}>
                {course.description}
              </Text>
            </View>
          ))
        ) : (
          <View style={styles.emptyState}>
            <View style={styles.emptyIcon}>
              <Text style={styles.minus}>−</Text>
            </View>

            <View style={styles.emptyContent}>
              <Text style={styles.emptyTitle}>
                No courses published yet
              </Text>
              <Text style={styles.emptySubtitle}>
                Courses will appear here as they're published.
              </Text>
            </View>
          </View>
        )}
      </View>

      <Footer onNavigate={onNavigate} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  hero: {
    minHeight: 230,
    marginHorizontal: 16,
    marginTop: 20,
    borderRadius: 18,
    overflow: 'hidden',
    justifyContent: 'center',
    backgroundColor: '#30251F',
  },
  heroImage: {
    resizeMode: 'cover',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(35, 25, 20, 0.72)',
  },
  heroContent: {
    paddingHorizontal: 22,
    paddingVertical: 30,
  },
  heroTitle: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  heroSubtitle: {
    color: '#F5F1EC',
    fontSize: 15,
    lineHeight: 23,
    maxWidth: 310,
  },
  tabsContainer: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    gap: 10,
  },
  tab: {
    borderWidth: 1,
    borderColor: '#E2DED9',
    borderRadius: 9,
    paddingHorizontal: 16,
    paddingVertical: 11,
  },
  activeTab: {
    backgroundColor: '#FFF4E9',
    borderColor: '#F47700',
  },
  tabText: {
    color: '#333333',
    fontSize: 13,
    fontWeight: '500',
  },
  activeTabText: {
    color: '#A94E00',
    fontWeight: '700',
  },
  filterSection: {
    marginHorizontal: 16,
    marginBottom: 24,
  },
  filterLabel: {
    color: '#292929',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 9,
  },
  dropdown: {
    height: 48,
    borderWidth: 1,
    borderColor: '#DADADA',
    borderRadius: 9,
    paddingHorizontal: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dropdownText: {
    color: '#292929',
    fontSize: 14,
  },
  arrow: {
    fontSize: 20,
    color: '#333333',
  },
  dropdownOptions: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 9,
    marginTop: 5,
    backgroundColor: '#FFFFFF',
  },
  option: {
    padding: 14,
  },
  optionText: {
    fontSize: 14,
    color: '#333333',
  },
  courseSection: {
    marginHorizontal: 16,
    marginBottom: 30,
  },
  emptyState: {
    minHeight: 105,
    backgroundColor: '#F7F7F5',
    borderWidth: 1,
    borderColor: '#E5E3DF',
    borderRadius: 15,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  emptyIcon: {
    height: 40,
    width: 40,
    borderRadius: 10,
    backgroundColor: '#E9F0DA',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  minus: {
    color: '#A85A00',
    fontSize: 26,
  },
  emptyContent: {
    flex: 1,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#242424',
    marginBottom: 5,
  },
  emptySubtitle: {
    fontSize: 13,
    color: '#777777',
    lineHeight: 19,
  },
  courseCard: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    marginBottom: 12,
  },
  courseTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#252525',
  },
  courseDescription: {
    fontSize: 13,
    color: '#777777',
    marginTop: 6,
  },
});

export default AllCoursesScreen;
