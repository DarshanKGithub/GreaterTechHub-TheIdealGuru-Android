import React, { useState } from 'react';
import {
  ImageBackground,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import Footer from '../components/Footer';

const careerPages = {
  'Career counselling': {
    title: 'Career Counselling',
    description:
      'Explore counselling options and book a session with a verified counsellor.',
    tabs: ['Career Counselling', 'My appointments'],
    emptyMessage: 'No counselling offerings are currently published.',
    secondaryMessage: "You don't have any appointments yet.",
  },
  Internships: {
    title: 'Internships',
    description:
      'Browse verified internship listings and compare deadlines and host types.',
    tabs: ['Internship catalog', 'My internships'],
    emptyMessage: 'No published listings match this selection.',
    secondaryMessage: "You don't have any internships yet.",
  },
  'Job information': {
    title: 'Job Information',
    description:
      'Find government and private-sector vacancies that match your interests.',
    tabs: ['Browse vacancies', 'Saved listings'],
    secondaryMessage: "You haven't saved any listings yet.",
  },
  'Job application packages': {
    title: 'Job application packages',
    description:
      'Compare application packages and choose how many companies to apply to.',
    tabs: ['Application packages', 'My job applications'],
    emptyMessage: 'No application packages are currently available.',
    secondaryMessage: "You don't have any job applications yet.",
  },
};

const filterOptions = {
  host: ['All hosts', 'On-site', 'Remote', 'Hybrid'],
  sector: [
    'All sectors',
    'Education',
    'Finance',
    'Healthcare',
    'Technology',
  ],
  employment: [
    'All employment types',
    'Full-time',
    'Part-time',
    'Contract',
    'Internship',
  ],
  deadline: ['Open only', 'All deadlines', 'Closing soon', 'Closed'],
};

function SelectField({ label, value, options, open, onToggle, onSelect }) {
  return (
    <View style={styles.selectField}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <Pressable style={styles.inputLike} onPress={onToggle}>
        <Text style={styles.inputValue}>{value}</Text>
        <Text style={styles.selectArrow}>{open ? '⌃' : '⌄'}</Text>
      </Pressable>
      {open && (
        <View style={styles.selectOptions}>
          {options.map(option => (
            <Pressable
              key={option}
              style={styles.selectOption}
              onPress={() => onSelect(option)}
            >
              <Text style={styles.inputValue}>{option}</Text>
            </Pressable>
          ))}
        </View>
      )}
    </View>
  );
}

function EmptyMessage({ children }) {
  return (
    <Text style={styles.emptyMessage}>{children}</Text>
  );
}

export default function CareerServicesScreen({ career, onNavigate }) {
  const page = careerPages[career] || careerPages['Career counselling'];
  const [activeTab, setActiveTab] = useState(page.tabs[0]);
  const [openFilter, setOpenFilter] = useState('');
  const [host, setHost] = useState('All hosts');
  const [sector, setSector] = useState('All sectors');
  const [employment, setEmployment] = useState('All employment types');
  const [deadline, setDeadline] = useState('Open only');
  const [keyword, setKeyword] = useState('');
  const [location, setLocation] = useState('');
  const [searchSubmitted, setSearchSubmitted] = useState(false);

  const handleSelect = setValue => value => {
    setValue(value);
    setOpenFilter('');
  };

  const renderJobSearch = () => (
    <View style={styles.searchBox}>
      <Text style={styles.fieldLabel}>Search vacancies</Text>
      <TextInput
        style={styles.textInput}
        value={keyword}
        onChangeText={setKeyword}
        placeholder="Title, employer or keyword"
        placeholderTextColor="#9A9A9A"
      />

      <View style={styles.searchField}>
        <SelectField
          label="Sector"
          value={sector}
          options={filterOptions.sector}
          open={openFilter === 'sector'}
          onToggle={() =>
            setOpenFilter(openFilter === 'sector' ? '' : 'sector')
          }
          onSelect={handleSelect(setSector)}
        />
      </View>

      <View style={styles.searchField}>
        <Text style={styles.fieldLabel}>Location</Text>
        <TextInput
          style={styles.textInput}
          value={location}
          onChangeText={setLocation}
          placeholder="Any location"
          placeholderTextColor="#9A9A9A"
        />
      </View>

      <View style={styles.searchField}>
        <SelectField
          label="Employment type"
          value={employment}
          options={filterOptions.employment}
          open={openFilter === 'employment'}
          onToggle={() =>
            setOpenFilter(openFilter === 'employment' ? '' : 'employment')
          }
          onSelect={handleSelect(setEmployment)}
        />
      </View>

      <View style={styles.searchField}>
        <SelectField
          label="Deadline status"
          value={deadline}
          options={filterOptions.deadline}
          open={openFilter === 'deadline'}
          onToggle={() =>
            setOpenFilter(openFilter === 'deadline' ? '' : 'deadline')
          }
          onSelect={handleSelect(setDeadline)}
        />
      </View>

      <Pressable
        style={styles.searchButton}
        onPress={() => setSearchSubmitted(true)}
      >
        <Text style={styles.searchButtonText}>Search jobs</Text>
      </Pressable>

      {searchSubmitted && (
        <EmptyMessage>No published vacancies match this search.</EmptyMessage>
      )}
    </View>
  );

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      <ImageBackground
        source={require('../assets/images/hero-library2.jpg')}
        style={styles.hero}
        imageStyle={styles.heroImage}
      >
        <View style={styles.heroOverlay} />
        <View style={styles.heroContent}>
          <Text style={styles.heroTitle}>{page.title}</Text>
          <Text style={styles.heroDescription}>{page.description}</Text>
        </View>
      </ImageBackground>

      <View style={styles.contentPanel}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabs}
        >
          {page.tabs.map(tab => (
            <Pressable
              key={tab}
              style={[
                styles.tab,
                activeTab === tab && styles.activeTab,
              ]}
              onPress={() => setActiveTab(tab)}
            >
              <Text
                style={[
                  styles.tabText,
                  activeTab === tab && styles.activeTabText,
                ]}
              >
                {tab}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        {activeTab !== page.tabs[0] ? (
          <EmptyMessage>{page.secondaryMessage}</EmptyMessage>
        ) : career === 'Internships' ? (
          <View style={styles.catalogContent}>
            <SelectField
              label="Host type"
              value={host}
              options={filterOptions.host}
              open={openFilter === 'host'}
              onToggle={() =>
                setOpenFilter(openFilter === 'host' ? '' : 'host')
              }
              onSelect={handleSelect(setHost)}
            />
            <EmptyMessage>{page.emptyMessage}</EmptyMessage>
          </View>
        ) : career === 'Job information' ? (
          renderJobSearch()
        ) : (
          <EmptyMessage>{page.emptyMessage}</EmptyMessage>
        )}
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
  heroOverlay: {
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
  heroDescription: {
    color: '#F5F1EC',
    fontSize: 15,
    lineHeight: 23,
    maxWidth: 340,
  },
  contentPanel: {
    marginHorizontal: 16,
    marginTop: 16,
    borderWidth: 1,
    borderColor: '#E7E1DC',
    borderRadius: 16,
    paddingHorizontal: 18,
    paddingBottom: 22,
    backgroundColor: '#FFFFFF',
  },
  tabs: {
    flexDirection: 'row',
    gap: 20,
    paddingTop: 20,
    paddingBottom: 16,
  },
  tab: {
    paddingBottom: 4,
    borderBottomWidth: 1,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: '#A94E00',
  },
  tabText: {
    color: '#A94E00',
    fontSize: 14,
  },
  activeTabText: {
    fontWeight: '600',
  },
  emptyMessage: {
    color: '#333333',
    fontSize: 14,
    lineHeight: 22,
    marginTop: 6,
  },
  catalogContent: {
    gap: 14,
  },
  fieldLabel: {
    color: '#333333',
    fontSize: 14,
    marginBottom: 7,
  },
  selectField: {
    width: '100%',
  },
  inputLike: {
    minHeight: 46,
    borderWidth: 1,
    borderColor: '#D9D4CF',
    borderRadius: 8,
    paddingHorizontal: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
  },
  inputValue: {
    color: '#333333',
    fontSize: 14,
    flexShrink: 1,
  },
  selectArrow: {
    color: '#333333',
    fontSize: 18,
    marginLeft: 8,
  },
  selectOptions: {
    borderWidth: 1,
    borderColor: '#E1DDD9',
    borderRadius: 8,
    marginTop: 4,
    backgroundColor: '#FFFFFF',
  },
  selectOption: {
    paddingHorizontal: 13,
    paddingVertical: 12,
  },
  searchBox: {
    marginTop: 4,
    padding: 14,
    borderRadius: 12,
    backgroundColor: '#F7F6F4',
  },
  textInput: {
    minHeight: 46,
    borderWidth: 1,
    borderColor: '#D9D4CF',
    borderRadius: 8,
    paddingHorizontal: 13,
    backgroundColor: '#FFFFFF',
    color: '#333333',
    fontSize: 14,
  },
  searchField: {
    marginTop: 14,
  },
  searchButton: {
    alignSelf: 'flex-start',
    marginTop: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: '#25221F',
  },
  searchButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 14,
  },
});
