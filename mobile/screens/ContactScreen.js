import React, { useRef, useState } from 'react';
import {
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from 'react-native';
import Footer from '../components/Footer';

const topics = [
  'Learning',
  'Careers',
  'Student services',
  'Partnerships',
  'Other',
];

const codePattern =
  /<\/?[a-z][^>]*>|javascript\s*:|\bfunction\b|=>|\b(?:const|let|var)\s+[A-Za-z_$][\w$]*\s*=|\b(?:eval|alert|document|window|console)\s*(?:\.|\()/i;

const initialForm = {
  name: '',
  email: '',
  phone: '',
  topic: '',
  message: '',
};

export default function ContactScreen({ onNavigate }) {
  const { width } = useWindowDimensions();
  const isWide = width >= 760;
  const scrollRef = useRef(null);
  const formOffset = useRef(0);
  const [form, setForm] = useState(initialForm);
  const [topicOpen, setTopicOpen] = useState(false);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');

  const updateField = (field, value) => {
    if (codePattern.test(value)) {
      setErrors(current => ({
        ...current,
        [field]: 'HTML and JavaScript code are not allowed.',
      }));
      setStatus('');
      return;
    }

    const cleanValue =
      field === 'phone' ? value.replace(/\D/g, '').slice(0, 10) : value;
    setForm(current => ({ ...current, [field]: cleanValue }));
    setErrors(current => ({ ...current, [field]: '' }));
    setStatus('');
  };

  const handleSubmit = () => {
    const nextErrors = { ...errors };
    if (!form.name.trim()) nextErrors.name = 'Enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (form.phone && !/^\d{10}$/.test(form.phone)) {
      nextErrors.phone = 'Enter a 10-digit phone number.';
    }
    if (!form.topic) nextErrors.topic = 'Select a topic.';
    if (!form.message.trim()) nextErrors.message = 'Enter your message.';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus('');
      return;
    }

    setStatus(
      'Your message is ready. Message delivery is not connected in this app yet.'
    );
  };

  const renderTextField = ({
    label,
    field,
    placeholder,
    keyboardType = 'default',
    multiline = false,
  }) => (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>
        {label}
        {field !== 'phone' ? <Text style={styles.required}> *</Text> : null}
      </Text>
      <TextInput
        style={[
          styles.input,
          multiline && styles.messageInput,
          errors[field] && styles.inputError,
        ]}
        value={form[field]}
        onChangeText={value => updateField(field, value)}
        placeholder={placeholder}
        placeholderTextColor="#9A928C"
        keyboardType={keyboardType}
        maxLength={field === 'phone' ? 10 : undefined}
        multiline={multiline}
        textAlignVertical={multiline ? 'top' : 'center'}
        autoCapitalize={field === 'email' ? 'none' : 'sentences'}
      />
      {errors[field] ? (
        <Text style={styles.errorText}>{errors[field]}</Text>
      ) : null}
    </View>
  );

  return (
    <ScrollView
      ref={scrollRef}
      style={styles.container}
      contentContainerStyle={styles.pageContent}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <View style={[styles.page, isWide && styles.pageWide]}>
        <View style={[styles.hero, isWide && styles.heroWide]}>
          <View style={styles.heroDark} />
          <View
            style={[
              styles.heroWarm,
              !isWide && styles.heroWarmMobile,
            ]}
          />
          <View style={styles.heroContent}>
            <Text style={styles.heroEyebrow}>—  CONTACT</Text>
            <Text style={styles.heroTitle}>
              Let's start a{' '}
              <Text style={styles.heroHighlight}>conversation.</Text>
            </Text>
            <Text style={styles.heroDescription}>
              Questions about learning, careers or partnerships?{'\n'}
              Our team is here to help.
            </Text>
            <View style={styles.heroActions}>
              <Pressable
                style={styles.heroButton}
                onPress={() =>
                  scrollRef.current?.scrollTo({
                    y: formOffset.current,
                    animated: true,
                  })
                }
              >
                <Text style={styles.heroButtonText}>Send a message  ↓</Text>
              </Pressable>
              <Pressable
                onPress={() => Linking.openURL('mailto:info@theidealguru.com')}
              >
                <Text style={styles.emailLink}>Email us  ↗</Text>
              </Pressable>
            </View>
          </View>
          {isWide && (
            <View style={styles.directContact}>
              <Text style={styles.directLabel}>Prefer a direct conversation?</Text>
              <Text style={styles.directEmail}>info@theidealguru.com</Text>
            </View>
          )}
        </View>

        <View
          style={[styles.detailsAndForm, isWide && styles.detailsAndFormWide]}
        >
          <View style={[styles.contactDetails, isWide && styles.detailsWide]}>
            <View style={styles.infoCard}>
              <Text style={styles.cardEyebrow}>VISIT US</Text>
              <Text style={styles.cardTitle}>Our office</Text>
              <Text style={styles.infoText}>
                Gohme Media and Events Pvt Ltd
                {'\n'}410 Ganesh Nagar Part II,
                {'\n'}East Delhi 110092
              </Text>
            </View>

            <View style={[styles.infoCard, styles.emailCard]}>
              <Text style={styles.cardEyebrow}>WRITE TO US</Text>
              <Text style={styles.cardTitle}>Email</Text>
              <Pressable
                onPress={() => Linking.openURL('mailto:info@theidealguru.com')}
              >
                <Text style={styles.contactEmail}>info@theidealguru.com</Text>
              </Pressable>
            </View>
          </View>

          <View
            style={[styles.formCard, isWide && styles.formCardWide]}
            onLayout={event => {
              formOffset.current = event.nativeEvent.layout.y;
            }}
          >
            <Text style={styles.cardEyebrow}>MESSAGE US</Text>
            <Text style={styles.formTitle}>How can we help?</Text>

            <View style={[styles.formGrid, isWide && styles.formGridWide]}>
              <View
                style={[styles.gridField, isWide && styles.gridFieldWide]}
              >
                {renderTextField({
                  label: 'Full name',
                  field: 'name',
                  placeholder: 'Your name',
                })}
              </View>
              <View
                style={[styles.gridField, isWide && styles.gridFieldWide]}
              >
                {renderTextField({
                  label: 'Email address',
                  field: 'email',
                  placeholder: 'you@example.com',
                  keyboardType: 'email-address',
                })}
              </View>
              <View
                style={[styles.gridField, isWide && styles.gridFieldWide]}
              >
                {renderTextField({
                  label: 'Phone number',
                  field: 'phone',
                  placeholder: '10-digit phone number',
                  keyboardType: 'phone-pad',
                })}
              </View>
              <View
                style={[styles.gridField, isWide && styles.gridFieldWide]}
              >
                <View style={styles.field}>
                  <Text style={styles.fieldLabel}>
                    What can we help with?<Text style={styles.required}> *</Text>
                  </Text>
                  <Pressable
                    style={[
                      styles.input,
                      styles.topicPicker,
                      errors.topic && styles.inputError,
                    ]}
                    onPress={() => setTopicOpen(value => !value)}
                  >
                    <Text
                      style={[
                        styles.topicText,
                        !form.topic && styles.placeholder,
                      ]}
                    >
                      {form.topic || 'Select a topic'}
                    </Text>
                    <Text style={styles.chevron}>{topicOpen ? '⌃' : '⌄'}</Text>
                  </Pressable>
                  {topicOpen && (
                    <View style={styles.topicOptions}>
                      {topics.map(topic => (
                        <Pressable
                          key={topic}
                          style={styles.topicOption}
                          onPress={() => {
                            setForm(current => ({ ...current, topic }));
                            setErrors(current => ({ ...current, topic: '' }));
                            setTopicOpen(false);
                          }}
                        >
                          <Text style={styles.topicText}>{topic}</Text>
                        </Pressable>
                      ))}
                    </View>
                  )}
                  {errors.topic ? (
                    <Text style={styles.errorText}>{errors.topic}</Text>
                  ) : null}
                </View>
              </View>
              <View style={styles.fullWidthField}>
                {renderTextField({
                  label: 'Your message',
                  field: 'message',
                  placeholder: 'Tell us a little about what you need...',
                  multiline: true,
                })}
              </View>
            </View>

            <View style={[styles.submitRow, isWide && styles.submitRowWide]}>
              <Text style={styles.privacyText}>
                By sending this form, you agree that our team may contact you
                about your inquiry.
              </Text>
              <Pressable style={styles.submitButton} onPress={handleSubmit}>
                <Text style={styles.submitButtonText}>Send message  ↗</Text>
              </Pressable>
            </View>
            {status ? <Text style={styles.statusText}>{status}</Text> : null}
          </View>
        </View>

        <View style={styles.bottomLinks}>
          <Pressable onPress={() => onNavigate?.('Home')}>
            <Text style={styles.bottomLink}>Back to home  ↗</Text>
          </Pressable>
          <Pressable
            onPress={() =>
              scrollRef.current?.scrollTo({ y: 0, animated: true })
            }
          >
            <Text style={styles.bottomLink}>Back to top  ↑</Text>
          </Pressable>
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
    flexGrow: 1,
    paddingTop: 22,
  },
  page: {
    width: '100%',
    maxWidth: 1240,
    alignSelf: 'center',
    paddingHorizontal: 20,
  },
  pageWide: {
    paddingHorizontal: 0,
  },
  hero: {
    minHeight: 440,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#25221F',
    justifyContent: 'center',
  },
  heroWide: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  heroDark: {
    ...StyleSheet.absoluteFillObject,
    right: '22%',
    backgroundColor: '#25221F',
  },
  heroWarm: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    width: '22%',
    backgroundColor: '#50301F',
    borderLeftWidth: 1,
    borderLeftColor: 'rgba(255,255,255,0.12)',
  },
  heroWarmMobile: {
    width: 0,
    borderLeftWidth: 0,
  },
  heroContent: {
    paddingHorizontal: 24,
    paddingVertical: 35,
    maxWidth: 720,
  },
  heroEyebrow: {
    color: '#FF8A32',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.2,
    marginBottom: 18,
  },
  heroTitle: {
    color: '#FFFFFF',
    fontSize: 40,
    lineHeight: 47,
    fontWeight: '800',
  },
  heroHighlight: {
    color: '#FF7417',
  },
  heroDescription: {
    color: '#F3EDE8',
    fontSize: 16,
    lineHeight: 25,
    marginTop: 14,
  },
  heroActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 18,
    marginTop: 22,
  },
  heroButton: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: '#FF7417',
  },
  heroButtonText: {
    color: '#201C19',
    fontSize: 14,
    fontWeight: '700',
  },
  emailLink: {
    color: '#FFD0A3',
    fontSize: 14,
    fontWeight: '700',
  },
  directContact: {
    alignSelf: 'stretch',
    width: '22%',
    paddingHorizontal: 22,
    paddingBottom: 32,
    justifyContent: 'flex-end',
  },
  directLabel: {
    color: '#D7CEC6',
    fontSize: 12,
    marginBottom: 7,
  },
  directEmail: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  detailsAndForm: {
    marginTop: 28,
    gap: 14,
  },
  detailsAndFormWide: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 18,
  },
  contactDetails: {
    gap: 14,
  },
  detailsWide: {
    width: '35%',
  },
  infoCard: {
    minHeight: 170,
    padding: 20,
    borderWidth: 1,
    borderColor: '#EFE2D7',
    borderRadius: 15,
    backgroundColor: '#FFF8F1',
  },
  emailCard: {
    minHeight: 145,
    backgroundColor: '#F7F5F3',
  },
  cardEyebrow: {
    color: '#A94E00',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
  },
  cardTitle: {
    color: '#302B27',
    fontSize: 22,
    marginTop: 8,
    marginBottom: 8,
  },
  infoText: {
    color: '#77716D',
    fontSize: 14,
    lineHeight: 23,
  },
  contactEmail: {
    color: '#A94E00',
    fontSize: 14,
    fontWeight: '700',
    marginTop: 3,
  },
  formCard: {
    padding: 20,
    borderWidth: 1,
    borderColor: '#EAE5E0',
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
  },
  formCardWide: {
    flex: 1,
    padding: 28,
  },
  formTitle: {
    color: '#302B27',
    fontSize: 32,
    lineHeight: 39,
    fontWeight: '400',
    marginTop: 8,
    marginBottom: 18,
  },
  formGrid: {
    gap: 14,
  },
  formGridWide: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  gridField: {
    width: '100%',
  },
  gridFieldWide: {
    width: '48%',
  },
  fullWidthField: {
    width: '100%',
  },
  field: {
    width: '100%',
  },
  fieldLabel: {
    color: '#292522',
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 7,
  },
  required: {
    color: '#D44824',
  },
  input: {
    minHeight: 46,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#DED8D2',
    borderRadius: 8,
    backgroundColor: '#FBFAF9',
    color: '#292522',
    fontSize: 14,
  },
  inputError: {
    borderColor: '#B3261E',
  },
  placeholder: {
    color: '#9A928C',
  },
  topicPicker: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  topicText: {
    color: '#332E2A',
    fontSize: 14,
  },
  chevron: {
    color: '#332E2A',
    fontSize: 18,
  },
  topicOptions: {
    marginTop: 4,
    borderWidth: 1,
    borderColor: '#E4DED8',
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
  },
  topicOption: {
    paddingHorizontal: 12,
    paddingVertical: 11,
  },
  messageInput: {
    minHeight: 132,
    paddingTop: 12,
  },
  errorText: {
    color: '#B3261E',
    fontSize: 12,
    marginTop: 5,
  },
  submitRow: {
    gap: 14,
    marginTop: 16,
  },
  submitRowWide: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  privacyText: {
    flex: 1,
    color: '#77716D',
    fontSize: 12,
    lineHeight: 18,
  },
  submitButton: {
    alignSelf: 'flex-start',
    paddingHorizontal: 16,
    paddingVertical: 13,
    borderRadius: 8,
    backgroundColor: '#25221F',
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  statusText: {
    color: '#4A6D27',
    fontSize: 13,
    lineHeight: 19,
    marginTop: 12,
  },
  bottomLinks: {
    flexDirection: 'row',
    gap: 22,
    paddingTop: 32,
    paddingBottom: 56,
  },
  bottomLink: {
    color: '#A94E00',
    fontSize: 14,
    fontWeight: '700',
    textDecorationLine: 'underline',
  },
});
