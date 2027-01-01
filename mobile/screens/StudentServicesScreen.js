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

const servicePages = {
  'Study in India': {
    title: 'Study in India',
    description:
      'Search college and program listings by location or field of study.',
    tabs: ['College catalog', 'My admission applications'],
    emptyMessage: 'No colleges match your search.',
    secondaryMessage: "You don't have any admission applications yet.",
    image: require('../assets/images/shimla-campus-4k.webp'),
  },
  'Study abroad': {
    title: 'Study Abroad',
    description: 'Explore university and program offerings by country.',
    tabs: ['University catalog', 'My study abroad cases'],
    emptyMessage: 'No university offerings are available.',
    secondaryMessage: "You don't have any study abroad cases yet.",
    image: require('../assets/images/hero-library.jpg'),
  },
  'Education visa': {
    title: 'Education Visa',
    description:
      'Explore published visa destinations and see what each application requires.',
    tabs: ['Visa destinations', 'My visa cases'],
    emptyMessage: 'No published visa destinations.',
    secondaryMessage: "You don't have any visa cases yet.",
    image: require('../assets/images/hero-library.jpg'),
  },
};

function SearchField({ label, value, onChangeText }) {
  return (
    <View style={styles.searchField}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput
        style={styles.textInput}
        value={value}
        onChangeText={onChangeText}
      />
    </View>
  );
}

export default function StudentServicesScreen({ service, onNavigate }) {
  const page = servicePages[service] || servicePages['Study in India'];
  const [activeTab, setActiveTab] = useState(page.tabs[0]);
  const [college, setCollege] = useState('');
  const [state, setState] = useState('');
  const [searchSubmitted, setSearchSubmitted] = useState(false);

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      <ImageBackground
        source={page.image}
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
          <Text style={styles.emptyMessage}>{page.secondaryMessage}</Text>
        ) : service === 'Study in India' ? (
          <View>
            <View style={styles.searchBox}>
              <SearchField
                label="College, program, or city"
                value={college}
                onChangeText={setCollege}
              />
              <SearchField
                label="State or union territory"
                value={state}
                onChangeText={setState}
              />
              <Pressable
                style={styles.searchButton}
                onPress={() => setSearchSubmitted(true)}
              >
                <Text style={styles.searchButtonText}>Search colleges</Text>
              </Pressable>
            </View>
            <Text style={styles.emptyMessage}>
              {searchSubmitted
                ? 'No colleges match your search.'
                : page.emptyMessage}
            </Text>
          </View>
        ) : (
          <Text style={styles.emptyMessage}>{page.emptyMessage}</Text>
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
  searchBox: {
    marginTop: 4,
    padding: 14,
    borderRadius: 12,
    backgroundColor: '#F7F6F4',
  },
  searchField: {
    marginBottom: 12,
  },
  fieldLabel: {
    color: '#333333',
    fontSize: 14,
    marginBottom: 7,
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
  searchButton: {
    alignSelf: 'flex-start',
    marginTop: 2,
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
  emptyMessage: {
    color: '#333333',
    fontSize: 14,
    lineHeight: 22,
    marginTop: 16,
    marginBottom: 4,
  },
});
