import React, { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from 'react-native';
import Footer from '../components/Footer';

const scoreRewards = [
  ['70%', '10%'],
  ['75%', '15%'],
  ['80%', '20%'],
  ['85%', '25%'],
  ['90%', '40%'],
  ['95%', '50%'],
];

const specialRewards = [
  'GuruGyansagar',
  'Guruvidyasagar',
  'theidealguru',
  'Bhagwan Shri Mahaveer Swami',
  'Bhagwan Shri Adinath Ji',
  'Acharya Shri Shanti Sagar Chani',
];

const formFields = [
  { name: 'programName', label: 'Program name', required: true },
  { name: 'studentName', label: "Student's full name", required: true },
  { name: 'classOrCourse', label: 'Class or course', required: true },
  { name: 'schoolOrCollege', label: 'School or college', required: true },
  { name: 'studentPhone', label: 'Student phone', required: true, phone: true },
  { name: 'email', label: 'Email (optional)', email: true },
  {
    name: 'guardianName',
    label: 'Parent or guardian name (optional)',
  },
  {
    name: 'guardianPhone',
    label: 'Parent or guardian phone (optional)',
    phone: true,
  },
  { name: 'city', label: 'City (optional)', fullWidth: true },
];

const initialForm = formFields.reduce((values, field) => {
  values[field.name] = '';
  return values;
}, {});

const codePattern =
  /<\/?[a-z][^>]*>|javascript\s*:|\bfunction\b|=>|\b(?:const|let|var)\s+[A-Za-z_$][\w$]*\s*=|\b(?:eval|alert|document|window|console)\s*(?:\.|\()/i;

function validateField(field, value) {
  if (field.required && !value.trim()) {
    return 'This field is required.';
  }

  if (codePattern.test(value)) {
    return 'HTML and JavaScript code are not allowed.';
  }

  if (field.phone && value && !/^\d{10}$/.test(value)) {
    return 'Enter a 10-digit phone number.';
  }

  if (
    field.email &&
    value &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
  ) {
    return 'Enter a valid email address.';
  }

  return '';
}

export default function StudentRegistrationScreen({ onNavigate }) {
  const { width } = useWindowDimensions();
  const isWide = width >= 700;
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [confirmed, setConfirmed] = useState(false);
  const [confirmationError, setConfirmationError] = useState('');
  const [submitMessage, setSubmitMessage] = useState('');

  const handleChange = (field, value) => {
    setForm(current => ({ ...current, [field.name]: value }));
    setErrors(current => ({ ...current, [field.name]: '' }));
    setSubmitMessage('');
  };

  const handleSubmit = () => {
    const nextErrors = {};
    formFields.forEach(field => {
      nextErrors[field.name] = validateField(field, form[field.name]);
    });

    const missingConfirmation = !confirmed;
    setErrors(nextErrors);
    setConfirmationError(
      missingConfirmation ? 'Please confirm before submitting.' : ''
    );

    if (
      Object.values(nextErrors).some(Boolean) ||
      missingConfirmation
    ) {
      setSubmitMessage('');
      return;
    }

    setSubmitMessage(
      'Details are valid. Registration submission is not connected in this app yet.'
    );
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.pageContent}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <View style={[styles.page, isWide && styles.pageWide]}>
        <Text style={styles.eyebrow}>PROGRAM REGISTRATION</Text>
        <Text style={styles.pageTitle}>Register as a student</Text>
        <Text style={styles.intro}>
          Fill in your details below. Your registration will be recorded for
          the program team.
        </Text>

        <View style={styles.rewardsCard}>
          <Text style={styles.sectionEyebrow}>RECOGNITION AND INCENTIVES</Text>
          <Text style={styles.rewardsTitle}>Student rewards</Text>
          <Text style={styles.rewardsDescription}>
            Assessment score rewards and special 100% awards.
          </Text>

          <View style={[styles.rewardPanels, isWide && styles.rewardPanelsWide]}>
            <View style={[styles.rewardPanel, isWide && styles.scorePanelWide]}>
              <Text style={styles.panelTitle}>Score-based rewards</Text>
              <View style={styles.rewardTableHeader}>
                <Text style={styles.tableHeader}>SCORE</Text>
                <Text style={styles.tableHeader}>REWARD</Text>
              </View>
              {scoreRewards.map(([score, reward]) => (
                <View key={score} style={styles.rewardRow}>
                  <Text style={styles.scoreText}>{score}</Text>
                  <Text style={styles.rewardText}>{reward}</Text>
                </View>
              ))}
            </View>

            <View style={[styles.rewardPanel, isWide && styles.specialPanelWide]}>
              <Text style={styles.panelTitle}>Special 100% rewards</Text>
              <View style={styles.specialRewards}>
                {specialRewards.map(reward => (
                  <View
                    key={reward}
                    style={[
                      styles.specialReward,
                      isWide && styles.specialRewardWide,
                    ]}
                  >
                    <Text style={styles.star}>★</Text>
                    <Text style={styles.specialRewardText}>{reward}</Text>
                  </View>
                ))}
              </View>
              <Text style={styles.rewardFootnote}>
                Each listed special reward is 100%.
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.formCard}>
          <View style={styles.formGrid}>
            {formFields.map(field => {
              const fieldWidth =
                !isWide || field.fullWidth ? '100%' : '48%';

              return (
                <View
                  key={field.name}
                  style={[styles.formField, { width: fieldWidth }]}
                >
                  <Text style={styles.fieldLabel}>{field.label}</Text>
                  <TextInput
                    style={[
                      styles.textInput,
                      errors[field.name] && styles.textInputError,
                    ]}
                    value={form[field.name]}
                    onChangeText={value => handleChange(field, value)}
                    keyboardType={
                      field.phone
                        ? 'phone-pad'
                        : field.email
                          ? 'email-address'
                          : 'default'
                    }
                    autoCapitalize={field.email ? 'none' : 'sentences'}
                  />
                  {errors[field.name] ? (
                    <Text style={styles.errorText}>{errors[field.name]}</Text>
                  ) : null}
                </View>
              );
            })}
          </View>

          <Pressable
            style={styles.confirmation}
            onPress={() => {
              setConfirmed(value => !value);
              setConfirmationError('');
              setSubmitMessage('');
            }}
          >
            <View
              style={[
                styles.checkbox,
                confirmed && styles.checkboxChecked,
              ]}
            >
              {confirmed ? <Text style={styles.checkmark}>✓</Text> : null}
            </View>
            <Text style={styles.confirmationText}>
              I confirm that these details are correct and that I am permitted
              to provide them for this program registration.
            </Text>
          </Pressable>
          {confirmationError ? (
            <Text style={styles.errorText}>{confirmationError}</Text>
          ) : null}

          <Pressable style={styles.submitButton} onPress={handleSubmit}>
            <Text style={styles.submitButtonText}>Submit registration</Text>
          </Pressable>
          {submitMessage ? (
            <Text style={styles.submitMessage}>{submitMessage}</Text>
          ) : null}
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
  pageContent: {
    paddingTop: 24,
  },
  page: {
    width: '100%',
    paddingHorizontal: 20,
    paddingBottom: 36,
    alignSelf: 'center',
  },
  pageWide: {
    maxWidth: 980,
    paddingHorizontal: 0,
  },
  eyebrow: {
    color: '#A94E00',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  pageTitle: {
    color: '#292522',
    fontSize: 34,
    lineHeight: 41,
    fontWeight: '700',
    marginTop: 10,
  },
  intro: {
    color: '#6E6A66',
    fontSize: 15,
    lineHeight: 23,
    marginTop: 4,
    maxWidth: 560,
  },
  rewardsCard: {
    marginTop: 24,
    padding: 18,
    borderWidth: 1,
    borderColor: '#F0E4DA',
    borderRadius: 16,
    backgroundColor: '#FFFCFA',
  },
  sectionEyebrow: {
    color: '#A94E00',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.2,
  },
  rewardsTitle: {
    color: '#292522',
    fontFamily: 'Georgia',
    fontSize: 27,
    marginTop: 10,
  },
  rewardsDescription: {
    color: '#77716D',
    fontSize: 13,
    marginTop: 8,
    marginBottom: 16,
  },
  rewardPanels: {
    gap: 12,
  },
  rewardPanelsWide: {
    flexDirection: 'row',
  },
  rewardPanel: {
    borderWidth: 1,
    borderColor: '#EFE5DE',
    borderRadius: 12,
    padding: 14,
    backgroundColor: '#FFFFFF',
  },
  scorePanelWide: {
    flex: 0.9,
  },
  specialPanelWide: {
    flex: 1.4,
  },
  panelTitle: {
    color: '#292522',
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 12,
  },
  rewardTableHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
    paddingBottom: 7,
  },
  tableHeader: {
    color: '#6D6863',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.7,
  },
  rewardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: '#F0ECE8',
  },
  scoreText: {
    color: '#5D5854',
    fontSize: 13,
  },
  rewardText: {
    color: '#A94E00',
    fontSize: 13,
    fontWeight: '700',
  },
  specialRewards: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
  },
  specialReward: {
    width: '100%',
    minHeight: 36,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 9,
    paddingVertical: 7,
    borderRadius: 8,
    backgroundColor: '#FFF8F3',
  },
  specialRewardWide: {
    width: '48%',
  },
  specialRewardText: {
    flex: 1,
    color: '#35302C',
    fontSize: 12,
    fontWeight: '600',
  },
  star: {
    color: '#F47700',
    fontSize: 13,
    marginRight: 7,
  },
  rewardFootnote: {
    color: '#A94E00',
    fontSize: 12,
    fontWeight: '700',
    marginTop: 10,
  },
  formCard: {
    marginTop: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: '#E8E4E0',
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
  },
  formGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 16,
  },
  formField: {
    marginBottom: 1,
  },
  fieldLabel: {
    color: '#303030',
    fontSize: 13,
    fontWeight: '500',
    marginBottom: 6,
  },
  textInput: {
    height: 44,
    paddingHorizontal: 11,
    borderWidth: 1,
    borderColor: '#D8D3CE',
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    color: '#292522',
    fontSize: 14,
  },
  textInputError: {
    borderColor: '#C43824',
  },
  errorText: {
    color: '#B3261E',
    fontSize: 12,
    marginTop: 5,
  },
  confirmation: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 20,
  },
  checkbox: {
    width: 18,
    height: 18,
    borderWidth: 1,
    borderColor: '#9B9690',
    borderRadius: 3,
    marginRight: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    borderColor: '#A94E00',
    backgroundColor: '#A94E00',
  },
  checkmark: {
    color: '#FFFFFF',
    fontSize: 13,
    lineHeight: 16,
    fontWeight: '700',
  },
  confirmationText: {
    flex: 1,
    color: '#4C535D',
    fontSize: 13,
    lineHeight: 19,
  },
  submitButton: {
    alignSelf: 'flex-start',
    marginTop: 18,
    paddingHorizontal: 17,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: '#25221F',
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  submitMessage: {
    color: '#4A6D27',
    fontSize: 13,
    lineHeight: 19,
    marginTop: 12,
  },
});
