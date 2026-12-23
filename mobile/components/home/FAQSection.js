
import React, { useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  Pressable,
  useWindowDimensions,
} from 'react-native';

const faqs = [
  {
    question: 'Can I browse before signing up?',
    answer:
      'Yes. You can explore available programs, courses, services and career information before creating an account.',
  },
  {
    question: 'How is my membership discount calculated?',
    answer:
      'Your membership discount is determined by your eligibility exam performance and the applicable membership plan.',
  },
  {
    question: 'Where can I get help choosing a course or career?',
    answer:
      'You can explore our career counselling and student guidance services to get help choosing a suitable course or career path.',
  },
];

export default function FAQSection() {
  const { width } = useWindowDimensions();
  const isMobile = width < 750;

  const [expandedIndex, setExpandedIndex] = useState(null);

  const toggleFAQ = (index) => {
    setExpandedIndex(
      expandedIndex === index ? null : index
    );
  };

  return (
    <View
      style={[
        styles.container,
        isMobile && styles.mobileContainer,
      ]}
    >

      {/* Left Heading */}
      <View
        style={[
          styles.leftContent,
          isMobile && styles.mobileLeftContent,
        ]}
      >
        <Text style={styles.heading}>
          Frequently{'\n'}asked questions
        </Text>

        <Pressable
          onPress={() => console.log('Find support')}
        >
          <Text style={styles.supportLink}>
            Find support ↗
          </Text>
        </Pressable>
      </View>

      {/* Right FAQ List */}
      <View
        style={[
          styles.faqContainer,
          isMobile && styles.mobileFaqContainer,
        ]}
      >
        {faqs.map((faq, index) => {
          const isExpanded = expandedIndex === index;

          return (
            <View
              key={index}
              style={styles.faqItem}
            >
              <Pressable
                style={styles.questionRow}
                onPress={() => toggleFAQ(index)}
              >
                <Text style={styles.arrow}>
                  {isExpanded ? '▾' : '▸'}
                </Text>

                <Text style={styles.question}>
                  {faq.question}
                </Text>
              </Pressable>

              {isExpanded && (
                <View style={styles.answerContainer}>
                  <Text style={styles.answer}>
                    {faq.answer}
                  </Text>
                </View>
              )}
            </View>
          );
        })}
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 40,
    paddingVertical: 85,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 45,
  },

  leftContent: {
    flex: 0.85,
    paddingTop: 0,
  },

  heading: {
    fontSize: 35,
    lineHeight: 40,
    fontFamily: 'serif',
    color: '#25221F',
    marginBottom: 18,
  },

  supportLink: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#98480B',
  },

  faqContainer: {
    flex: 1.15,
    paddingTop: 0,
  },

  faqItem: {
    borderTopWidth: 1,
    borderTopColor: '#DADADA',
  },

  questionRow: {
    minHeight: 50,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    gap: 10,
  },

  arrow: {
    fontSize: 15,
    color: '#25221F',
    width: 17,
  },

  question: {
    flex: 1,
    fontSize: 15,
    fontWeight: 'bold',
    color: '#25221F',
  },

  answerContainer: {
    paddingLeft: 27,
    paddingRight: 10,
    paddingBottom: 20,
  },

  answer: {
    fontSize: 15,
    lineHeight: 24,
    color: '#77736D',
  },

  mobileContainer: {
    flexDirection: 'column',
    paddingHorizontal: 22,
    paddingVertical: 55,
    gap: 35,
  },

  mobileLeftContent: {
    width: '100%',
    flex: 0,
  },

  mobileFaqContainer: {
    width: '100%',
    flex: 0,
  },
});
