
import React, { useState } from 'react';

import {
  Modal,
  View,
  Text,
  Pressable,
  StyleSheet,
  ScrollView,
} from 'react-native';

const menuItems = [
  'Learn',
  'Careers',
  'Student Services',
  'Services',
  'Student Registration',
  'Membership',
  'About Us',
  'Inspiration',
  'Contact Us',
];

const learnItems = [
  'All Courses',
  'English Language',
  'Certified Courses',
  'Talent Hunt',
];

const careersItems = [
  'Career counselling',
  'Internships',
  'Job information',
  'Job application packages',
];

const studentServiceItems = [
  'Study in India',
  'Study abroad',
  'Education visa',
];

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

const serviceItems = serviceGroups.flatMap(group => group.items);

export default function MenuDrawer({
  visible,
  onClose,
  onNavigate,
}) {
  const [learnExpanded, setLearnExpanded] = useState(false);
  const [careersExpanded, setCareersExpanded] = useState(false);
  const [studentServicesExpanded, setStudentServicesExpanded] =
    useState(false);
  const [servicesExpanded, setServicesExpanded] = useState(false);

  const handleItemPress = (item) => {
    if (item === 'Learn') {
      setLearnExpanded(!learnExpanded);
      setCareersExpanded(false);
      setStudentServicesExpanded(false);
      setServicesExpanded(false);
      return;
    }

    if (item === 'Careers') {
      setCareersExpanded(!careersExpanded);
      setLearnExpanded(false);
      setStudentServicesExpanded(false);
      setServicesExpanded(false);
      return;
    }

    if (item === 'Student Services') {
      setStudentServicesExpanded(!studentServicesExpanded);
      setLearnExpanded(false);
      setCareersExpanded(false);
      setServicesExpanded(false);
      return;
    }

    if (item === 'Services') {
      setServicesExpanded(!servicesExpanded);
      setLearnExpanded(false);
      setCareersExpanded(false);
      setStudentServicesExpanded(false);
      return;
    }

    if (item === 'Student Registration') {
      onNavigate(item);
      setLearnExpanded(false);
      setCareersExpanded(false);
      setStudentServicesExpanded(false);
      setServicesExpanded(false);
      return;
    }

    if (item === 'Membership') {
      onNavigate(item);
      setLearnExpanded(false);
      setCareersExpanded(false);
      setStudentServicesExpanded(false);
      setServicesExpanded(false);
      return;
    }

    if (item === 'About Us') {
      onNavigate(item);
      setLearnExpanded(false);
      setCareersExpanded(false);
      setStudentServicesExpanded(false);
      setServicesExpanded(false);
      return;
    }

    if (item === 'Inspiration') {
      onNavigate(item);
      setLearnExpanded(false);
      setCareersExpanded(false);
      setStudentServicesExpanded(false);
      setServicesExpanded(false);
      return;
    }

    if (item === 'Contact Us') {
      onNavigate(item);
      setLearnExpanded(false);
      setCareersExpanded(false);
      setStudentServicesExpanded(false);
      setServicesExpanded(false);
      return;
    }

    if (item === 'Sign In' || item === 'Create Account') {
      onNavigate(item);
      setLearnExpanded(false);
      setCareersExpanded(false);
      setStudentServicesExpanded(false);
      setServicesExpanded(false);
      return;
    }

    if (
      learnItems.includes(item) ||
      careersItems.includes(item) ||
      studentServiceItems.includes(item) ||
      item === 'All services' ||
      serviceItems.includes(item)
    ) {
      onNavigate(item);
      setLearnExpanded(false);
      setCareersExpanded(false);
      setStudentServicesExpanded(false);
      setServicesExpanded(false);
      return;
    }

    onClose();
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.drawer}>
          <View style={styles.top}>
            <Text style={styles.logo}>TheIdealGuru</Text>

            <Pressable onPress={onClose}>
              <Text style={styles.close}>✕</Text>
            </Pressable>
          </View>

          <ScrollView>
            {menuItems.map((item, index) => (
              <View key={index}>
                <Pressable
                  style={styles.menuItem}
                  onPress={() => handleItemPress(item)}
                >
                  <Text style={styles.menuText}>{item}</Text>

                  {(
                    item === 'Learn' ||
                    item === 'Careers' ||
                    item === 'Student Services' ||
                    item === 'Services'
                  ) && (
                    <Text style={styles.arrow}>
                      {(item === 'Learn' && learnExpanded) ||
                      (item === 'Careers' && careersExpanded) ||
                      (item === 'Student Services' &&
                        studentServicesExpanded) ||
                      (item === 'Services' && servicesExpanded)
                        ? '⌃'
                        : '⌄'}
                    </Text>
                  )}
                </Pressable>

                {item === 'Learn' && learnExpanded && (
                  <View style={styles.submenu}>
                    {learnItems.map((subItem) => (
                      <Pressable
                        key={subItem}
                        style={styles.submenuItem}
                        onPress={() => handleItemPress(subItem)}
                      >
                        <Text style={styles.submenuText}>
                          {subItem}
                        </Text>
                      </Pressable>
                    ))}
                  </View>
                )}

                {item === 'Careers' && careersExpanded && (
                  <View style={styles.submenu}>
                    {careersItems.map((subItem) => (
                      <Pressable
                        key={subItem}
                        style={styles.submenuItem}
                        onPress={() => handleItemPress(subItem)}
                      >
                        <Text style={styles.submenuText}>
                          {subItem}
                        </Text>
                      </Pressable>
                    ))}
                  </View>
                )}

                {item === 'Student Services' &&
                  studentServicesExpanded && (
                    <View style={styles.submenu}>
                      {studentServiceItems.map((subItem) => (
                        <Pressable
                          key={subItem}
                          style={styles.submenuItem}
                          onPress={() => handleItemPress(subItem)}
                        >
                          <Text style={styles.submenuText}>
                            {subItem}
                          </Text>
                        </Pressable>
                      ))}
                    </View>
                  )}

                {item === 'Services' && servicesExpanded && (
                  <View style={styles.servicesMenu}>
                    <Pressable
                      style={styles.allServicesItem}
                      onPress={() => handleItemPress('All services')}
                    >
                      <Text style={styles.serviceGroupTitle}>
                        All services
                      </Text>
                    </Pressable>
                    {serviceGroups.map(group => (
                      <View key={group.title} style={styles.serviceGroup}>
                        <Text style={styles.serviceGroupTitle}>
                          {group.title}
                        </Text>
                        {group.items.map(subItem => (
                          <Pressable
                            key={subItem}
                            style={styles.submenuItem}
                            onPress={() => handleItemPress(subItem)}
                          >
                            <Text style={styles.submenuText}>
                              {subItem}
                            </Text>
                          </Pressable>
                        ))}
                      </View>
                    ))}
                  </View>
                )}
              </View>
            ))}

            <View style={styles.buttons}>
              <Pressable onPress={() => handleItemPress('Sign In')}>
                <Text style={styles.login}>Sign In</Text>
              </Pressable>
              <Pressable onPress={() => handleItemPress('Create Account')}>
                <Text style={styles.register}>Create Account</Text>
              </Pressable>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  drawer: {
    width: '82%',
    height: '100%',
    backgroundColor: '#FFFFFF',
    padding: 22,
  },
  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
  },
  logo: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#25221F',
  },
  close: {
    fontSize: 25,
    color: '#25221F',
  },
  menuItem: {
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  menuText: {
    fontSize: 16,
    color: '#25221F',
  },
  arrow: {
    fontSize: 20,
    color: '#25221F',
  },
  submenu: {
    backgroundColor: '#F8F7F5',
    paddingLeft: 18,
  },
  servicesMenu: {
    backgroundColor: '#F8F7F5',
    paddingHorizontal: 14,
    paddingBottom: 8,
  },
  allServicesItem: {
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: '#E4E0DC',
  },
  serviceGroup: {
    paddingTop: 14,
  },
  serviceGroupTitle: {
    color: '#A94E00',
    fontSize: 14,
    fontWeight: '700',
    paddingVertical: 6,
  },
  submenuItem: {
    paddingVertical: 13,
  },
  submenuText: {
    fontSize: 14,
    color: '#555555',
  },
  buttons: {
    marginTop: 25,
    gap: 20,
  },
  login: {
    fontSize: 16,
    color: '#25221F',
  },
  register: {
    backgroundColor: '#F58220',
    color: '#FFFFFF',
    padding: 14,
    textAlign: 'center',
    borderRadius: 5,
    overflow: 'hidden',
  },
});
