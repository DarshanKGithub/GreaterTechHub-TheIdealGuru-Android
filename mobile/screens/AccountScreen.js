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

const codePattern =
  /<\/?[a-z][^>]*>|javascript\s*:|\bfunction\b|=>|\b(?:const|let|var)\s+[A-Za-z_$][\w$]*\s*=|\b(?:eval|alert|document|window|console)\s*(?:\.|\()/i;

const isValidDateOfBirth = value => {
  const match = value.match(/^(\d{2})-(\d{2})-(\d{4})$/);
  if (!match) return false;

  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);
  const date = new Date(year, month - 1, day);

  return (
    date.getDate() === day &&
    date.getMonth() === month - 1 &&
    date.getFullYear() === year
  );
};

export default function AccountScreen({ mode, onModeChange }) {
  const { width } = useWindowDimensions();
  const isWide = width >= 760;
  const isRegister = mode === 'register';
  const [name, setName] = useState('');
  const [registration, setRegistration] = useState({
    fatherName: '',
    motherName: '',
    mobile: '',
    alternateMobile: '',
    dateOfBirth: '',
    address: '',
    schoolName: '',
  });
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const validateText = value => {
    if (codePattern.test(value)) {
      setError('HTML and JavaScript code are not allowed.');
      setMessage('');
      return false;
    }
    return true;
  };

  const handleSubmit = () => {
    if (isRegister && !name.trim()) {
      setError('Enter your full name.');
      return;
    }
    if (isRegister && !validateText(name)) return;
    if (
      isRegister &&
      !validateText(
        [
          registration.fatherName,
          registration.motherName,
          registration.address,
          registration.schoolName,
        ].join(' ')
      )
    ) {
      return;
    }
    if (
      isRegister &&
      (!registration.fatherName.trim() || !registration.motherName.trim())
    ) {
      setError("Enter both parents' names.");
      return;
    }
    if (isRegister && !/^\d{10}$/.test(registration.mobile)) {
      setError('Enter a 10-digit mobile number.');
      return;
    }
    if (
      isRegister &&
      registration.alternateMobile &&
      !/^\d{10}$/.test(registration.alternateMobile)
    ) {
      setError('Alternative mobile number must be 10 digits.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Enter a valid email address.');
      return;
    }
    if (
      isRegister &&
      !isValidDateOfBirth(registration.dateOfBirth)
    ) {
      setError('Enter date of birth in dd-mm-yyyy format.');
      return;
    }
    if (
      isRegister &&
      (!registration.address.trim() || !registration.schoolName.trim())
    ) {
      setError('Enter your address and school name.');
      return;
    }
    if (!password) {
      setError('Enter your password.');
      return;
    }
    if (isRegister && password.length < 12) {
      setError('Use at least 12 characters for your password.');
      return;
    }
    setError('');
    setMessage(
      isRegister
        ? 'Your details are valid. Verification email is not connected in this app yet.'
        : 'Your details are valid. Sign-in is not connected in this app yet.'
    );
  };

  const updateName = value => {
    if (validateText(value)) {
      setName(value);
      setError('');
      setMessage('');
    }
  };

  const updateEmail = value => {
    if (validateText(value)) {
      setEmail(value);
      setError('');
      setMessage('');
    }
  };

  const updateRegistrationField = (field, value) => {
    if (codePattern.test(value)) {
      setError('HTML and JavaScript code are not allowed.');
      setMessage('');
      return;
    }
    const cleanValue =
      field === 'mobile' || field === 'alternateMobile'
        ? value.replace(/\D/g, '').slice(0, 10)
        : value;
    setRegistration(current => ({ ...current, [field]: cleanValue }));
    setError('');
    setMessage('');
  };

  const renderRegisterField = (
    label,
    field,
    value,
    onChangeText,
    options = {}
  ) => (
    <View
      style={[
        styles.registerField,
        isWide ? styles.registerFieldWide : styles.registerFieldNarrow,
      ]}
    >
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={[
          styles.input,
          options.multiline && styles.addressInput,
        ]}
        value={value}
        onChangeText={onChangeText}
        keyboardType={options.keyboardType || 'default'}
        maxLength={
          field === 'mobile' || field === 'alternateMobile' ? 10 : undefined
        }
        placeholder={options.placeholder}
        placeholderTextColor="#8D8782"
        multiline={options.multiline}
        textAlignVertical={options.multiline ? 'top' : 'center'}
        autoCapitalize={field === 'email' ? 'none' : 'sentences'}
      />
    </View>
  );

  return (
    <View style={[styles.container, isWide && styles.containerWide]}>
      <ScrollView
        style={[styles.formPanel, isWide && styles.formPanelWide]}
        contentContainerStyle={[
          styles.formPanelContent,
          isRegister && styles.registerPanelContent,
        ]}
        keyboardShouldPersistTaps="handled"
      >
        <View
          style={[
            styles.form,
            isRegister && styles.registerForm,
            { maxWidth: isRegister ? 560 : 470 },
          ]}
        >
          <Text style={styles.eyebrow}>
            {isRegister ? 'JOIN THE IDEAL GURU' : 'THE IDEAL GURU ACCOUNT'}
          </Text>
          <Text style={[styles.title, isRegister && styles.registerTitle]}>
            {isRegister ? 'Create your\naccount' : 'Welcome back'}
          </Text>
          <Text style={styles.subtitle}>
            {isRegister
              ? 'Enter your details. We’ll email you a link to verify your account.'
              : 'Sign in with your email address and password.'}
          </Text>

          {isRegister && (
            <>
              <View
                style={[
                  styles.registerRow,
                  !isWide && styles.registerRowNarrow,
                ]}
              >
                {renderRegisterField(
                  'Name',
                  'name',
                  name,
                  updateName
                )}
                {isWide && <View style={styles.registerSpacer} />}
              </View>
              <View
                style={[
                  styles.registerRow,
                  !isWide && styles.registerRowNarrow,
                ]}
              >
                {renderRegisterField(
                  "Father's name",
                  'fatherName',
                  registration.fatherName,
                  value => updateRegistrationField('fatherName', value)
                )}
                {renderRegisterField(
                  "Mother's name",
                  'motherName',
                  registration.motherName,
                  value => updateRegistrationField('motherName', value)
                )}
              </View>
              <View
                style={[
                  styles.registerRow,
                  !isWide && styles.registerRowNarrow,
                ]}
              >
                {renderRegisterField(
                  'Mobile number',
                  'mobile',
                  registration.mobile,
                  value => updateRegistrationField('mobile', value),
                  { keyboardType: 'phone-pad' }
                )}
                {renderRegisterField(
                  'Alternative mobile number (optional)',
                  'alternateMobile',
                  registration.alternateMobile,
                  value => updateRegistrationField('alternateMobile', value),
                  { keyboardType: 'phone-pad' }
                )}
              </View>
              <View
                style={[
                  styles.registerRow,
                  !isWide && styles.registerRowNarrow,
                ]}
              >
                {renderRegisterField(
                  'Email address',
                  'email',
                  email,
                  updateEmail,
                  { keyboardType: 'email-address' }
                )}
                {renderRegisterField(
                  'Date of birth',
                  'dateOfBirth',
                  registration.dateOfBirth,
                  value => updateRegistrationField('dateOfBirth', value),
                  { placeholder: 'dd-mm-yyyy' }
                )}
              </View>
              <View
                style={[
                  styles.registerRow,
                  !isWide && styles.registerRowNarrow,
                ]}
              >
                {renderRegisterField(
                  'Address',
                  'address',
                  registration.address,
                  value => updateRegistrationField('address', value),
                  { multiline: true }
                )}
                {renderRegisterField(
                  'School name',
                  'schoolName',
                  registration.schoolName,
                  value => updateRegistrationField('schoolName', value)
                )}
              </View>
              <View
                style={[
                  styles.registerRow,
                  !isWide && styles.registerRowNarrow,
                ]}
              >
                <View
                  style={[
                    styles.registerField,
                    isWide
                      ? styles.registerFieldWide
                      : styles.registerFieldNarrow,
                  ]}
                >
                  <Text style={styles.label}>Password</Text>
                  <View style={styles.passwordInput}>
                    <TextInput
                      style={styles.passwordTextInput}
                      value={password}
                      onChangeText={value => {
                        setPassword(value);
                        setError('');
                        setMessage('');
                      }}
                      secureTextEntry={!passwordVisible}
                      autoComplete="new-password"
                    />
                    <Pressable
                      style={styles.visibilityButton}
                      onPress={() =>
                        setPasswordVisible(value => !value)
                      }
                      accessibilityRole="button"
                      accessibilityLabel={
                        passwordVisible ? 'Hide password' : 'Show password'
                      }
                    >
                      <Text style={styles.visibilityIcon}>
                        {passwordVisible ? '◉' : '◎'}
                      </Text>
                    </Pressable>
                  </View>
                  <Text style={styles.passwordHint}>
                    Use at least 12 characters.
                  </Text>
                </View>
                {isWide && <View style={styles.registerSpacer} />}
              </View>
            </>
          )}

          {!isRegister && (
            <>
              <View style={styles.field}>
                <Text style={styles.label}>Email address</Text>
                <TextInput
                  style={styles.input}
                  value={email}
                  onChangeText={updateEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoComplete="email"
                />
              </View>

              <View style={styles.field}>
                <Text style={styles.label}>Password</Text>
                <View style={styles.passwordInput}>
                  <TextInput
                    style={styles.passwordTextInput}
                    value={password}
                    onChangeText={value => {
                      setPassword(value);
                      setError('');
                      setMessage('');
                    }}
                    secureTextEntry={!passwordVisible}
                    autoComplete="password"
                  />
                  <Pressable
                    style={styles.visibilityButton}
                    onPress={() => setPasswordVisible(value => !value)}
                    accessibilityRole="button"
                    accessibilityLabel={
                      passwordVisible ? 'Hide password' : 'Show password'
                    }
                  >
                    <Text style={styles.visibilityIcon}>
                      {passwordVisible ? '◉' : '◎'}
                    </Text>
                  </Pressable>
                </View>
              </View>
            </>
          )}

          {error ? <Text style={styles.error}>{error}</Text> : null}

          <Pressable style={styles.submitButton} onPress={handleSubmit}>
            <Text style={styles.submitText}>
              {isRegister ? 'Send verification link' : 'Sign in'}
            </Text>
          </Pressable>

          {!isRegister && (
            <Pressable
              style={styles.forgotButton}
              onPress={() => {
                if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
                  setError('Enter your valid email address first.');
                  setMessage('');
                  return;
                }
                setError('');
                setMessage(
                  'Password recovery is not connected in this app yet.'
                );
              }}
            >
              <Text style={styles.link}>Forgot password?</Text>
            </Pressable>
          )}

          {message ? <Text style={styles.message}>{message}</Text> : null}

          <View style={styles.accountPrompt}>
            <Text style={styles.promptText}>
              {isRegister
                ? 'Already have an account? '
                : 'New to The Ideal Guru? '}
            </Text>
            <Pressable
              onPress={() => {
                setError('');
                setMessage('');
                onModeChange(isRegister ? 'login' : 'register');
              }}
            >
              <Text style={styles.link}>
                {isRegister ? 'Sign in' : 'Create an account'}
              </Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  containerWide: {
    flexDirection: 'row',
  },
  formPanel: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  formPanelWide: {
    flex: 1,
  },
  formPanelContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 26,
    paddingVertical: 34,
  },
  registerPanelContent: {
    justifyContent: 'flex-start',
  },
  form: {
    width: '100%',
    alignSelf: 'center',
  },
  registerForm: {
    paddingTop: 4,
  },
  eyebrow: {
    color: '#A94E00',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.2,
    marginBottom: 18,
  },
  title: {
    color: '#25221F',
    fontSize: 42,
    lineHeight: 49,
    fontWeight: '800',
  },
  registerTitle: {
    color: '#302B27',
    fontFamily: 'Georgia',
    fontSize: 42,
    lineHeight: 48,
    fontWeight: '400',
  },
  subtitle: {
    color: '#77716D',
    fontSize: 15,
    lineHeight: 22,
    marginTop: 8,
    marginBottom: 24,
  },
  field: {
    marginBottom: 16,
  },
  label: {
    color: '#25221F',
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 7,
  },
  input: {
    height: 46,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#D9D1CA',
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    color: '#25221F',
    fontSize: 15,
  },
  addressInput: {
    height: 66,
    paddingTop: 10,
  },
  registerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 12,
  },
  registerRowNarrow: {
    flexDirection: 'column',
    gap: 0,
  },
  registerField: {
    marginBottom: 0,
  },
  registerFieldWide: {
    width: '48%',
  },
  registerFieldNarrow: {
    width: '100%',
  },
  registerSpacer: {
    width: '48%',
  },
  passwordHint: {
    color: '#77716D',
    fontSize: 13,
    marginTop: 7,
  },
  passwordInput: {
    height: 46,
    borderWidth: 1,
    borderColor: '#D9D1CA',
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  passwordTextInput: {
    flex: 1,
    height: '100%',
    paddingHorizontal: 12,
    color: '#25221F',
    fontSize: 15,
  },
  visibilityButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  visibilityIcon: {
    color: '#554F49',
    fontSize: 18,
  },
  error: {
    color: '#B3261E',
    fontSize: 13,
    marginBottom: 12,
  },
  submitButton: {
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    backgroundColor: '#FF6B00',
    marginTop: 2,
  },
  submitText: {
    color: '#221E1B',
    fontSize: 14,
    fontWeight: '800',
  },
  forgotButton: {
    alignSelf: 'flex-start',
    marginTop: 22,
  },
  link: {
    color: '#A94E00',
    fontSize: 13,
    fontWeight: '700',
    textDecorationLine: 'underline',
  },
  message: {
    color: '#4A6D27',
    fontSize: 13,
    lineHeight: 19,
    marginTop: 14,
  },
  accountPrompt: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 15,
  },
  promptText: {
    color: '#77716D',
    fontSize: 13,
  },
});
