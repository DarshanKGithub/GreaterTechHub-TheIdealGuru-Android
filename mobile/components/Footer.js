import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  Pressable,
  useWindowDimensions,
} from 'react-native';

const Footer = ({ onNavigate }) => {
  const { width } = useWindowDimensions();
  const isWide = width >= 700;

  const footerLinks = [
    {
      title: 'LEARNING',
      links: ['Course catalog', 'My learning'],
    },
    {
      title: 'CAREERS',
      links: [
        'Career counselling',
        'Internships',
        'Job information',
        'Job application packages',
      ],
    },
    {
      title: 'STUDENT SERVICES',
      links: ['Study in India', 'Study abroad', 'Education visa'],
    },
    {
      title: 'POLICIES AND SUPPORT',
      links: ['Privacy', 'Refunds', 'Cancellations', 'Support'],
    },
  ];

  const companyButtons = ['About us', 'Inspiration', 'Verify a certificate'];

  const LinkItem = ({ label }) => (
    <Pressable
      style={styles.linkItem}
      onPress={() => onNavigate?.(label)}
    >
      <Text style={styles.linkText}>{label}</Text>
    </Pressable>
  );

  return (
    <View style={styles.footer}>

      {/* Orange Top Border */}
      <View style={styles.topBorder} />

      <View style={[
        styles.footerContent,
        isWide && styles.footerContentWide
      ]}>

        {/* Company Information */}
        <View style={[
          styles.companySection,
          isWide && styles.companySectionWide
        ]}>

          <Image
            source={require('../assets/images/logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />

          <Text style={styles.description}>
            Education, career guidance, and student support
            for every next step.
          </Text>

          <Text style={styles.companyName}>
            Gohme Media and Events Pvt Ltd
          </Text>

          <Text style={styles.address}>
            410 Ganesh Nagar Part II, East Delhi 110092
          </Text>

          <View style={styles.companyButtons}>
            {companyButtons.map((item) => (
              <Pressable
                key={item}
                style={styles.companyButton}
                onPress={() => onNavigate?.(item)}
              >
                <Text style={styles.buttonText}>
                  {item}  ↗
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Footer Navigation */}
        <View style={[
          styles.linksContainer,
          isWide && styles.linksContainerWide
        ]}>
          {footerLinks.map((section) => (
            <View key={section.title} style={styles.linkColumn}>
              <Text style={styles.columnTitle}>
                {section.title}
              </Text>

              {section.links.map((link) => (
                <LinkItem key={link} label={link} />
              ))}
            </View>
          ))}
        </View>

      </View>

      {/* Bottom Copyright Bar */}
      <View style={styles.bottomBar}>
        <Text style={styles.copyright}>
          © The Ideal Guru
        </Text>

        <Text style={styles.poweredBy}>
          By GreaterTechHub
        </Text>
      </View>

    </View>
  );
};

const styles = StyleSheet.create({
  footer: {
    backgroundColor: '#FFFFFF',
    marginTop: 30,
  },

  topBorder: {
    height: 3,
    backgroundColor: '#F47700',
    width: '100%',
  },

  footerContent: {
    paddingHorizontal: 24,
    paddingTop: 45,
    paddingBottom: 40,
  },

  footerContentWide: {
    flexDirection: 'row',
    paddingHorizontal: 34,
    paddingTop: 75,
    paddingBottom: 75,
  },

  companySection: {
    width: '100%',
    marginBottom: 40,
  },

  companySectionWide: {
    width: '30%',
    borderRightWidth: 1,
    borderRightColor: '#E5E5E5',
    paddingRight: 30,
    marginBottom: 0,
  },

  logo: {
    width: 155,
    height: 45,
    marginBottom: 24,
  },

  description: {
    fontSize: 15,
    color: '#666666',
    lineHeight: 25,
    marginBottom: 20,
  },

  companyName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#222222',
    marginBottom: 8,
  },

  address: {
    fontSize: 14,
    color: '#666666',
    lineHeight: 23,
    marginBottom: 20,
  },

  companyButtons: {
    alignItems: 'flex-start',
    gap: 12,
  },

  companyButton: {
    backgroundColor: '#252321',
    paddingHorizontal: 17,
    paddingVertical: 15,
    borderRadius: 10,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },

  linksContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 35,
  },

  linksContainerWide: {
    flex: 1,
    flexWrap: 'nowrap',
    paddingLeft: 35,
    columnGap: 20,
  },

  linkColumn: {
    width: '48%',
  },

  columnTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: '#222222',
    marginBottom: 22,
    letterSpacing: 0.6,
  },

  linkItem: {
    marginBottom: 19,
  },

  linkText: {
    fontSize: 14,
    color: '#666666',
  },

  bottomBar: {
    borderTopWidth: 1,
    borderTopColor: '#E5E5E5',
    paddingHorizontal: 24,
    paddingVertical: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
  },

  copyright: {
    fontSize: 13,
    color: '#666666',
  },

  poweredBy: {
    fontSize: 13,
    color: '#666666',
  },
});

export default Footer;
