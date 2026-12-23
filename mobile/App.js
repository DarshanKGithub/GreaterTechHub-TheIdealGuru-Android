
import React, { useState } from 'react';
import {
  Image,
  View,
  Text,
  StyleSheet,
  StatusBar,
  ScrollView,
  SafeAreaView,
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
import Footer from './components/Footer';

export default function App() {
  const [menuVisible, setMenuVisible] = useState(false);

  return (
    <SafeAreaView
  style={styles.container}
  edges={['top']}>
      <StatusBar
  barStyle="dark-content"
  backgroundColor="#FFFFFF"/>

      <Header onMenuPress={() => setMenuVisible(true)} />

      <MenuDrawer
        visible={menuVisible}
        onClose={() => setMenuVisible(false)}
      />
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
      >
        <Image
          source={require('./assets/images/hero-library.jpg')}
          style={styles.heroImage}
          resizeMode="cover"
        />

        <View style={styles.heroContent}>
          <Text style={styles.heading}>
            Learn new skills.
          </Text>

          <Text style={styles.highlight}>
            Plan what's next.
          </Text>

          <Text style={styles.description}>
            Explore courses, career guidance,
            and student services for your
            next step in education or work.
          </Text>

          <View style={styles.buttons}>
            <CustomButton
              title="Explore Programs"
              onPress={() => {}}
            />

            <CustomButton
              title="Create an Account"
              outline
              onPress={() => {}}
            />
          </View>
        </View>
         {/* Explore Services Section */}
        <ServicesSection />
        {/* Featured Programs Section */}
        <FeaturedProgramsSection />
        <MembershipStepsSection />
        <TalentHuntSection />
        <FAQSection />
        <StudentAccountSection />
        <Footer />
      </ScrollView>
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
