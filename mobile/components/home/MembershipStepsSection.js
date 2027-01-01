
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  useWindowDimensions,
} from 'react-native';

const membershipSteps = [
  {
    number: '01',
    title: 'Create your account',
    description: 'Register and verify your email address.',
  },
  {
    number: '02',
    title: 'Take the eligibility exam',
    description:
      'Complete the exam for your school or college membership track.',
  },
  {
    number: '03',
    title: 'Review your membership',
    description:
      'See your plan, price, and any performance-based discount before payment.',
  },
  {
    number: '04',
    title: 'Build your resume',
    description:
      'Save your first resume to finish onboarding and open your student dashboard.',
  },
];

export default function MembershipStepsSection({ onStartRegistration }) {
  const { width } = useWindowDimensions();

  const isMobile = width < 700;

  return (
    <View
  style={[
    styles.container,
    isMobile && styles.mobileContainer,
  ]}
>
      {/* Left Content */}
      <View
        style={[
          styles.leftContent,
          isMobile && styles.mobileLeftContent,
        ]}
      >
        <Text style={styles.heading}>
          How student{'\n'}membership works
        </Text>

        <Text style={styles.description}>
          Start with an eligibility exam. Your result determines
          whether you receive a discount on membership.
        </Text>

        <Pressable
          style={styles.registrationButton}
          onPress={onStartRegistration}
        >
          <Text style={styles.registrationText}>
            Start registration ↗
          </Text>
        </Pressable>
      </View>

      {/* Right Steps */}
      <View
        style={[
          styles.stepsContainer,
          isMobile && styles.mobileStepsContainer,
        ]}
      >
        {membershipSteps.map((step) => (
          <View
            key={step.number}
            style={[
              styles.stepCard,
              isMobile && styles.mobileStepCard,
            ]}
          >
            <View style={styles.numberCircle}>
              <Text style={styles.numberText}>
                {step.number}
              </Text>
            </View>

            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>
                {step.title}
              </Text>

              <Text style={styles.stepDescription}>
                {step.description}
              </Text>
            </View>
          </View>
        ))}
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 34,
    paddingVertical: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 35,
  },

  leftContent: {
    flex: 0.9,
    justifyContent: 'center',
  },

  heading: {
    fontSize: 35,
    lineHeight: 40,
    fontFamily: 'serif',
    color: '#25221F',
    marginBottom: 16,
  },

  description: {
    fontSize: 16,
    lineHeight: 27,
    color: '#77736D',
    maxWidth: 440,
  },

  registrationButton: {
    alignSelf: 'flex-start',
    marginTop: 25,
  },

  registrationText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#A34B0A',
  },

  stepsContainer: {
    flex: 1.15,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 15,
  },

  stepCard: {
    width: '48%',
    minHeight: 136,
    borderWidth: 1,
    borderColor: '#E1E1E1',
    borderRadius: 15,
    padding: 19,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 13,
    backgroundColor: '#FFFFFF',
  },

  numberCircle: {
    width: 34,
    height: 34,
    borderRadius: 20,
    backgroundColor: '#F47700',
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
  },

  numberText: {
    color: '#25221F',
    fontSize: 12,
    fontWeight: 'bold',
  },

  stepContent: {
    flex: 1,
  },

  stepTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#25221F',
    marginBottom: 7,
  },

  stepDescription: {
    fontSize: 15,
    lineHeight: 23,
    color: '#77736D',
  },

  mobileLeftContent: {
    flex: 0,
    width: '100%',
  },

  mobileStepsContainer: {
    flex: 0,
    width: '100%',
    flexDirection: 'column',
    gap: 15,
  },

  mobileStepCard: {
    width: '100%',
    minHeight: 110,
  },
  mobileContainer: {
  flexDirection: 'column',
  alignItems: 'stretch',
  paddingHorizontal: 20,
  paddingVertical: 45,
  gap: 35,
},
});
