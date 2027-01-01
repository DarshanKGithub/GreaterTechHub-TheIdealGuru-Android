
import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  Pressable,
  useWindowDimensions,
} from 'react-native';

export default function TalentHuntSection() {
  const { width } = useWindowDimensions();
  const isMobile = width < 750;

  return (
    <View style={styles.wrapper}>

      <View
        style={[
          styles.card,
          isMobile && styles.mobileCard,
        ]}
      >

        {/* Left Image Section */}
        <View
          style={[
            styles.imageContainer,
            isMobile && styles.mobileImageContainer,
          ]}
        >
          <Image
            source={require('../../assets/images/talent-hunt.jpg')}
            style={styles.image}
            resizeMode="cover"
          />

          <View style={styles.imageOverlay}>
            <Text style={styles.imageLabel}>
              Student competitions
            </Text>
          </View>
        </View>

        {/* Right Content Section */}
        <View
          style={[
            styles.content,
            isMobile && styles.mobileContent,
          ]}
        >
          <Text style={styles.eyebrow}>
            DISCOVER WHAT STUDENTS CAN ACHIEVE
          </Text>

          <Text style={styles.heading}>
            Talent Hunt
          </Text>

          <Text style={styles.description}>
            Explore student competitions and review eligibility,
            entry fees, and exam dates in each published listing.
          </Text>

          <Pressable
            style={styles.button}
            onPress={() => console.log('Explore competitions')}
          >
            <Text style={styles.buttonText}>
              Explore competitions
            </Text>

            <Text style={styles.buttonArrow}>↗</Text>
          </Pressable>
        </View>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingVertical: 20,
  },

  card: {
     width: '100%',
  flexDirection: 'row',
  borderWidth: 1,
  borderColor: '#DDDDDD',
  borderRadius: 22,
  overflow: 'hidden',
  backgroundColor: '#FFFFFF',
  minHeight: 400,
  alignItems: 'stretch',
  },

  imageContainer: {
    width: '45%',
  height: 400,
  position: 'relative',
  flexShrink: 0,
  },

  image: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  top: 0,
  left: 0,
  },

  imageOverlay: {
    position: 'absolute',
    bottom: 25,
    left: 28,
  },

  imageLabel: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.5)',
    backgroundColor: 'rgba(40,35,30,0.55)',
    borderRadius: 30,
    paddingHorizontal: 16,
    paddingVertical: 12,
    overflow: 'hidden',
  },

  content: {
    width: '55%',
  flexShrink: 1,
  justifyContent: 'center',
  paddingHorizontal: 45,
  paddingVertical: 45,
  },

  eyebrow: {
    fontSize: 13,
    fontWeight: 'bold',
    letterSpacing: 1.5,
    color: '#98480B',
    marginBottom: 18,
  },

  heading: {
    fontSize: 35,
    fontFamily: 'serif',
    color: '#25221F',
    marginBottom: 20,
  },

  description: {
    fontSize: 16,
    lineHeight: 30,
    color: '#77736D',
    maxWidth: 500,
    marginBottom: 30,
  },

  button: {
    backgroundColor: '#F47700',
    paddingHorizontal: 23,
    paddingVertical: 19,
    borderRadius: 12,
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },

  buttonText: {
    color: '#25221F',
    fontSize: 16,
    fontWeight: 'bold',
  },

  buttonArrow: {
    color: '#25221F',
    fontSize: 17,
  },

  mobileCard: {
  flexDirection: 'column',
  minHeight: 0,
},

mobileImageContainer: {
  width: '100%',
  height: 260,
  flexShrink: 0,
},

mobileContent: {
  width: '100%',
  flexShrink: 0,
  paddingHorizontal: 24,
  paddingVertical: 35,
},
});
