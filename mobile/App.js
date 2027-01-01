
import React, { useEffect, useRef, useState } from 'react';
import {
  Image,
  View,
  Text,
  StyleSheet,
  StatusBar,
  ScrollView,
  SafeAreaView,
  BackHandler,
} from 'react-native';

import Header from './components/Header';
import MenuDrawer from './components/MenuDrawer';
import CustomButton from './components/CustomButton';
import ServicesSection from './components/home/ServicesSection';
import FeaturedProgramsSection from './components/home/FeaturedProgramsSection';
import MembershipStepsSection from './components/home/MembershipStepsSection';
import TalentHuntSection from './components/home/TalentHuntSection';
import FAQSection from './components/home/FAQSection';
import StudentAccountSection from './components/home/StudentAccountSection';
import AllCoursesScreen from './screens/AllCoursesScreen';
import CareerServicesScreen from './screens/CareerServicesScreen';
import StudentServicesScreen from './screens/StudentServicesScreen';
import ServicesScreen from './screens/ServicesScreen';
import StudentRegistrationScreen from './screens/StudentRegistrationScreen';
import AboutUsScreen from './screens/AboutUsScreen';
import InspirationScreen from './screens/InspirationScreen';
import ContactScreen from './screens/ContactScreen';
import AccountScreen from './screens/AccountScreen';
import Footer from './components/Footer';

export default function App() {
  const [menuVisible, setMenuVisible] = useState(false);
  const [currentScreen, setCurrentScreen] = useState('Home');
  const [selectedSubject, setSelectedSubject] =
    useState('All subject areas');
  const [selectedCareer, setSelectedCareer] = useState('');
  const [selectedStudentService, setSelectedStudentService] = useState('');
  const [selectedService, setSelectedService] = useState('All services');
  const [accountMode, setAccountMode] = useState('login');
  const [membershipOffset, setMembershipOffset] = useState(null);
  const [membershipScrollPending, setMembershipScrollPending] =
    useState(false);
  const homeScrollRef = useRef(null);

  useEffect(() => {
    const backAction = () => {
      if (menuVisible) {
        setMenuVisible(false);
        return true;
      }

      if (currentScreen !== 'Home') {
        setCurrentScreen('Home');
        return true;
      }

      return false;
    };

    const subscription = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction
    );

    return () => subscription.remove();
  }, [currentScreen, menuVisible]);

  useEffect(() => {
    if (
      currentScreen === 'Home' &&
      membershipScrollPending &&
      membershipOffset !== null
    ) {
      homeScrollRef.current?.scrollTo({
        y: membershipOffset,
        animated: true,
      });
      setMembershipScrollPending(false);
    }
  }, [currentScreen, membershipOffset, membershipScrollPending]);

  const handleMenuNavigation = item => {
    if (item === 'Home') {
      setCurrentScreen('Home');
      setMembershipScrollPending(false);
      setMenuVisible(false);
      return;
    }

    const subjectMap = {
      'All Courses': 'All subject areas',
      'Course catalog': 'All subject areas',
      'My learning': 'All subject areas',
      'English Language': 'English Language',
      'Certified Courses': 'Certified Courses',
      'Talent Hunt': 'Talent Hunt',
    };

    if (subjectMap[item]) {
      setSelectedSubject(subjectMap[item]);
      setCurrentScreen('AllCourses');
    } else if (
      [
        'Career counselling',
        'Career Counselling',
        'Internships',
        'Job information',
        'Job application packages',
      ].includes(item)
    ) {
      setSelectedCareer(
        item === 'Career Counselling' ? 'Career counselling' : item
      );
      setCurrentScreen('Careers');
    } else if (
      ['Study in India', 'Study abroad', 'Education visa'].includes(item)
    ) {
      setSelectedStudentService(item);
      setCurrentScreen('StudentServices');
    } else if (item === 'Student Registration') {
      setCurrentScreen('StudentRegistration');
    } else if (item === 'Membership') {
      setCurrentScreen('Home');
      setMembershipScrollPending(true);
    } else if (['About Us', 'About us'].includes(item)) {
      setCurrentScreen('AboutUs');
    } else if (item === 'Inspiration') {
      setCurrentScreen('Inspiration');
    } else if (
      ['Contact Us', 'Contact us', 'Support'].includes(item)
    ) {
      setCurrentScreen('Contact');
    } else if (item === 'Sign In') {
      setAccountMode('login');
      setCurrentScreen('Auth');
    } else if (item === 'Create Account') {
      setAccountMode('register');
      setCurrentScreen('Auth');
    } else {
      setSelectedService(item);
      setCurrentScreen('Services');
    }

    setMenuVisible(false);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <Header
        showBack={currentScreen !== 'Home'}
        showMenu={currentScreen !== 'Auth'}
        onMenuPress={() => setMenuVisible(true)}
        onBackPress={() => {
          setCurrentScreen('Home');
          setMembershipScrollPending(false);
          homeScrollRef.current?.scrollTo({ y: 0, animated: true });
        }}
      />

      <MenuDrawer
        visible={menuVisible}
        onClose={() => setMenuVisible(false)}
        onNavigate={handleMenuNavigation}
      />

      {currentScreen === 'AllCourses' ? (
        <AllCoursesScreen
          selectedSubject={selectedSubject}
          onNavigate={handleMenuNavigation}
        />
      ) : currentScreen === 'Careers' ? (
        <CareerServicesScreen
          key={selectedCareer}
          career={selectedCareer}
          onNavigate={handleMenuNavigation}
        />
      ) : currentScreen === 'StudentServices' ? (
        <StudentServicesScreen
          key={selectedStudentService}
          service={selectedStudentService}
          onNavigate={handleMenuNavigation}
        />
      ) : currentScreen === 'Services' ? (
        <ServicesScreen
          key={selectedService}
          service={selectedService}
          onNavigate={handleMenuNavigation}
        />
      ) : currentScreen === 'StudentRegistration' ? (
        <StudentRegistrationScreen onNavigate={handleMenuNavigation} />
      ) : currentScreen === 'AboutUs' ? (
        <AboutUsScreen onNavigate={handleMenuNavigation} />
      ) : currentScreen === 'Inspiration' ? (
        <InspirationScreen onNavigate={handleMenuNavigation} />
      ) : currentScreen === 'Contact' ? (
        <ContactScreen onNavigate={handleMenuNavigation} />
      ) : currentScreen === 'Auth' ? (
        <AccountScreen
          mode={accountMode}
          onModeChange={setAccountMode}
        />
      ) : (
        <ScrollView
          ref={homeScrollRef}
          contentContainerStyle={{ flexGrow: 1 }}
        >
          <Image
            source={require('./assets/images/hero-library.jpg')}
            style={styles.heroImage}
            resizeMode="cover"
          />

          <View style={styles.heroContent}>
            <Text style={styles.heading}>Learn new skills.</Text>
            <Text style={styles.highlight}>Plan what's next.</Text>

            <Text style={styles.description}>
              Explore courses, career guidance,
              and student services for your
              next step in education or work.
            </Text>

            <View style={styles.buttons}>
              <CustomButton
                title="Explore Programs"
                onPress={() => handleMenuNavigation('All Courses')}
              />

              <CustomButton
                title="Create an Account"
                outline
                onPress={() => handleMenuNavigation('Create Account')}
              />
            </View>
          </View>

          <ServicesSection onNavigate={handleMenuNavigation} />
          <FeaturedProgramsSection onNavigate={handleMenuNavigation} />
          <View
            onLayout={event =>
              setMembershipOffset(event.nativeEvent.layout.y)
            }
          >
            <MembershipStepsSection
              onStartRegistration={() =>
                handleMenuNavigation('Student Registration')
              }
            />
          </View>
          <TalentHuntSection
            onNavigate={() => handleMenuNavigation('Talent Hunt')}
          />
          <FAQSection
            onSupportPress={() => handleMenuNavigation('Contact Us')}
          />
          <StudentAccountSection
            onCreateAccount={() =>
              handleMenuNavigation('Create Account')
            }
          />
          <Footer onNavigate={handleMenuNavigation} />
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  heroImage: {
    width: '100%',
    height: 230,
  },
  heroContent: {
    flex: 1,
    backgroundColor: '#25221F',
    paddingHorizontal: 28,
    paddingVertical: 45,
  },
  heading: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  highlight: {
    fontSize: 30,
    fontStyle: 'italic',
    color: '#F58220',
    marginTop: 5,
  },
  description: {
    fontSize: 17,
    color: '#FFFFFF',
    lineHeight: 27,
    marginTop: 24,
    marginBottom: 30,
  },
  buttons: {
    gap: 15,
    alignItems: 'flex-start',
  },
});
