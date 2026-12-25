import React, { useRef, useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import Footer from '../components/Footer';

const chapters = [
  {
    title: 'बचपन की मुस्कान',
    text:
      'मुरैना में जन्मे उमेश कुमार का बचपन जिज्ञासा, अध्ययन और आध्यात्मिक रुचि से आगे बढ़ा। बाल्यकाल से ही उनका मन साधना और आत्मचिंतन की ओर आकर्षित था।',
  },
  {
    title: 'संस्कारों का आरोहण',
    text:
      'परिवार और संतों के सान्निध्य ने उनके जीवन में संयम, धर्म-अध्ययन और वैराग्य के संस्कार दृढ़ किए।',
  },
  {
    title: 'कुमार अवस्था में त्याग की उत्कंठा',
    text:
      'किशोरावस्था में उन्होंने सादगी और त्याग के मार्ग को अपनाने का निश्चय किया तथा जैन धर्मग्रंथों का अध्ययन आरंभ किया।',
  },
  {
    title: 'ब्रह्मचर्य का निश्चय एवं घर से वैराग्य',
    text:
      'अध्ययन और साधु-संतों के संपर्क से उनका ब्रह्मचर्य का संकल्प मजबूत हुआ। उन्होंने सांसारिक जीवन के बजाय आत्मकल्याण के मार्ग को चुना।',
  },
  {
    title: 'आचार्य श्री विद्यासागर जी से लिया ब्रहमचर्य का नियम',
    text:
      '1974 में उन्होंने आचार्य श्री विद्यासागर जी महाराज से आजीवन ब्रह्मचर्य व्रत लिया। उन्होंने व्याकरण, तत्वार्थ सूत्र और जैन सिद्धांत से जुड़े ग्रंथों का गहन अध्ययन किया।',
  },
  {
    title: 'आचार्य सुमति सागर जी से क्षुल्लक दीक्षा',
    text:
      '5 नवम्बर 1976 को सोनागिर में आचार्य श्री सुमति सागर जी महाराज से क्षुल्लक दीक्षा लेकर वे क्षुल्लक श्री गुण सागर जी बने।',
  },
  {
    title: 'प्रभावना से जैन धर्म का बड़ा प्रभाव',
    text:
      'उनके प्रवचनों और आचरण से अनेक लोगों को त्याग तथा धर्ममार्ग की प्रेरणा मिली। उन्होंने यात्राओं और प्रवचनों के माध्यम से समाज में आध्यात्मिक जागरूकता बढ़ाई।',
  },
  {
    title: 'दिगम्बरत्व का शंखनाद',
    text:
      '31 मार्च 1988 को सोनागिर सिद्धक्षेत्र में उन्हें दिगम्बर जैनेश्वरी दीक्षा प्राप्त हुई और मुनि श्री ज्ञान सागर के रूप में प्रतिष्ठा मिली।',
  },
  {
    title: 'गुरु ने घोषित किया उपाध्याय',
    text:
      '30 जनवरी 1989 को सरधना में आचार्य श्री सुमति सागर जी महाराज ने उन्हें उपाध्याय पद प्रदान किया। इसके बाद वे उपाध्याय ज्ञान सागर जी के नाम से विख्यात हुए।',
  },
  {
    title: 'सराकोद्वारक उपाध्याय श्री',
    text:
      'उन्होंने सराक समुदाय के बीच प्रवास कर शिक्षा, धार्मिक पाठशालाओं और सामाजिक सहयोग को प्रोत्साहित किया तथा समुदाय को अपनी जैन परंपरा से जोड़ने का कार्य किया।',
  },
  {
    title: 'जैनत्व गौरव को बढ़ाती गोष्ठियाँ व सम्मेलन',
    text:
      'सम्मेलनों, गोष्ठियों और प्रवचनों के जरिए उन्होंने विद्वानों, युवाओं और समाजसेवियों को अहिंसा, शाकाहार और अपरिग्रह के संदेश के साथ संगठित किया।',
  },
  {
    title: 'उपाध्याय से आचार्य ज्ञान सागर',
    text:
      '25 वर्षों तक उपाध्याय पद पर धर्म प्रभावना के बाद 27 मई 2013 को उन्हें आचार्य पद पर प्रतिष्ठित किया गया।',
  },
  {
    title: 'त्रिलोक तीर्थ की पूर्णता में बने सहभागी',
    text:
      'बड़ागाँव में वर्षायोग के दौरान उन्होंने त्रिलोक तीर्थ के निर्माण कार्य को दिशा दी। 2015 में यहाँ पंचकल्याणक प्रतिष्ठा महोत्सव संपन्न हुआ।',
  },
  {
    title: 'सोनागिर का चातुर्मास',
    text:
      '2015 का चातुर्मास सोनागिर में प्रवचन, साधना और धार्मिक गतिविधियों के साथ संपन्न हुआ।',
  },
  {
    title: 'ज्ञानतीर्थ और वर्षायोग',
    text:
      '2016 में मुरैना में वर्षायोग के दौरान ज्ञानतीर्थ के निर्माण को गति मिली और अनेक धार्मिक कार्यक्रम आयोजित हुए।',
  },
  {
    title: 'समाधि और स्मृति',
    text:
      '2020 में महावीर निर्वाण दिवस पर उन्होंने समाधि धारण की। उनके मार्गदर्शक कार्यों और शिक्षाओं को आगे बढ़ाने का संकल्प उनके अनुयायियों ने लिया।',
  },
];

const milestones = [
  ['1957', 'जन्म', 'मुरैना, मध्य प्रदेश'],
  ['1974', 'ब्रह्मचर्य व्रत', 'आचार्य श्री विद्यासागर जी से'],
  ['1976', 'क्षुल्लक दीक्षा', 'सोनागिर जी'],
  ['1988', 'मुनि दीक्षा', 'सोनागिर जी'],
  ['1989', 'उपाध्याय पद', 'सरधना, मेरठ'],
  ['2013', 'आचार्य पद', 'बड़ागाँव, बागपत'],
];

const biographyDetails = [
  ['जन्म नाम', 'श्री उमेश कुमार जैन'],
  ['जन्म', '1 मई 1957, मुरैना'],
  ['पिता', 'श्री शांतिलाल जी जैन'],
  ['माता', 'श्रीमती अशरफी देवी जैन'],
  ['दीक्षा गुरु', 'आचार्य श्री सुमतिसागर जी महाराज'],
  ['मुनि दीक्षा का नाम', 'मुनि श्री ज्ञानसागर जी'],
];

export default function InspirationScreen({ onNavigate }) {
  const { width } = useWindowDimensions();
  const isWide = width >= 760;
  const scrollRef = useRef(null);
  const [offsets, setOffsets] = useState({});

  const saveOffset = key => event => {
    const y = event.nativeEvent.layout.y;
    setOffsets(current =>
      current[key] === y ? current : { ...current, [key]: y }
    );
  };

  const scrollTo = key => {
    const isBiographyAnchor =
      key === 'overview' || key.startsWith('chapter-');
    const y =
      offsets[key] === undefined
        ? undefined
        : offsets[key] +
          (isBiographyAnchor ? offsets.biography || 0 : 0);
    if (y !== undefined) {
      scrollRef.current?.scrollTo({ y, animated: true });
    }
  };

  return (
    <ScrollView
      ref={scrollRef}
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.page}>
        <View
          style={[
            styles.hero,
            isWide && styles.heroWide,
            !isWide && styles.heroMobile,
          ]}
        >
          <View style={styles.heroAccent} />
          <View style={styles.heroText}>
            <Text style={styles.heroEyebrow}>OUR INSPIRATION</Text>
            <Text style={styles.heroTitle}>
              Acharya Shri Gyan Sagar Ji Maharaj
            </Text>
            <Text style={styles.heroHindi}>
              सराकोद्धारक श्री १०८ ज्ञान सागर जी महाराज
            </Text>
            <Pressable
              style={styles.heroButton}
              onPress={() => scrollTo('timeline')}
            >
              <Text style={styles.heroButtonText}>Explore his life  ↓</Text>
            </Pressable>
          </View>
          <Image
            source={require('../assets/images/gyan-sagar-maharaj.jpeg')}
            style={[styles.heroPortrait, isWide && styles.heroPortraitWide]}
            resizeMode="contain"
            accessibilityLabel="Acharya Shri Gyan Sagar Ji Maharaj"
          />
        </View>

        <View
          style={styles.timelineSection}
          onLayout={saveOffset('timeline')}
        >
          <Text style={styles.sectionEyebrow}>जीवन यात्रा</Text>
          <Text style={styles.sectionTitle}>प्रमुख पड़ाव</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.timeline}
          >
            {milestones.map(([year, title, detail]) => (
              <View key={year} style={styles.milestoneCard}>
                <View style={styles.milestoneDash} />
                <Text style={styles.milestoneYear}>{year}</Text>
                <Text style={styles.milestoneTitle}>{title}</Text>
                <Text style={styles.milestoneDetail}>{detail}</Text>
              </View>
            ))}
          </ScrollView>
        </View>

        <View
          style={[styles.biographyLayout, isWide && styles.biographyLayoutWide]}
          onLayout={saveOffset('biography')}
        >
          <View style={[styles.toc, isWide && styles.tocWide]}>
            <Text style={styles.tocTitle}>विषय सूची</Text>
            <ScrollView
              nestedScrollEnabled
              style={styles.tocList}
              showsVerticalScrollIndicator={isWide}
            >
              {chapters.map((chapter, index) => (
                <Pressable
                  key={chapter.title}
                  style={styles.tocItem}
                  onPress={() => scrollTo(`chapter-${index}`)}
                >
                  <Text style={styles.tocText}>{chapter.title}</Text>
                </Pressable>
              ))}
            </ScrollView>
          </View>

          <View style={styles.biography}>
            <View onLayout={saveOffset('overview')}>
              <Text style={styles.sectionEyebrow}>OUR INSPIRATION</Text>
              <Text style={styles.biographyTitle}>जीवन परिचय</Text>
              <Text style={styles.biographyIntro}>
                आचार्य श्री ज्ञानसागर जी महाराज का जीवन अध्ययन, संयम, तप और
                समाजसेवा की प्रेरक यात्रा रहा। उनके प्रवचनों और कार्यों ने अनेक
                लोगों को अहिंसा, त्याग और आत्मकल्याण के मार्ग से जोड़ा।
              </Text>

              <View style={styles.detailsCard}>
                {biographyDetails.map(([label, value]) => (
                  <View key={label} style={styles.detailItem}>
                    <Text style={styles.detailLabel}>{label}</Text>
                    <Text style={styles.detailValue}>{value}</Text>
                  </View>
                ))}
              </View>
              <Text style={styles.note}>
                उनका जीवन धर्म, अनुशासन और जनकल्याण के प्रति समर्पण का संदेश
                देता है।
              </Text>
            </View>

            {chapters.map((chapter, index) => (
              <View
                key={chapter.title}
                style={styles.chapter}
                onLayout={saveOffset(`chapter-${index}`)}
              >
                <Text style={styles.chapterTitle}>{chapter.title}</Text>
                <Text style={styles.chapterText}>{chapter.text}</Text>
              </View>
            ))}
          </View>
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
  page: {
    width: '100%',
    maxWidth: 1320,
    alignSelf: 'center',
    paddingHorizontal: 20,
  },
  hero: {
    minHeight: 350,
    marginTop: 20,
    marginHorizontal: 0,
    paddingHorizontal: 24,
    paddingVertical: 28,
    justifyContent: 'center',
    overflow: 'hidden',
    borderRadius: 20,
    backgroundColor: '#481D24',
  },
  heroWide: {
    minHeight: 430,
    paddingHorizontal: 64,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  heroMobile: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  heroPortrait: {
    width: '100%',
    height: 210,
    marginTop: 18,
  },
  heroPortraitWide: {
    width: '42%',
    height: 360,
    marginTop: 0,
  },
  heroAccent: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: '42%',
    backgroundColor: '#8E2637',
    opacity: 0.7,
  },
  heroText: {
    maxWidth: 560,
  },
  heroEyebrow: {
    color: '#FFD18C',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.4,
    marginBottom: 14,
  },
  heroTitle: {
    color: '#FFF8EA',
    fontSize: 36,
    lineHeight: 43,
    fontWeight: '800',
  },
  heroHindi: {
    color: '#F3C68D',
    fontSize: 20,
    lineHeight: 30,
    marginTop: 12,
  },
  heroButton: {
    alignSelf: 'flex-start',
    marginTop: 22,
    paddingHorizontal: 17,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: '#FFD18C',
  },
  heroButtonText: {
    color: '#36251E',
    fontSize: 14,
    fontWeight: '700',
  },
  timelineSection: {
    paddingTop: 32,
    paddingBottom: 28,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE8E2',
  },
  sectionEyebrow: {
    color: '#A94E00',
    fontSize: 13,
    marginBottom: 8,
  },
  sectionTitle: {
    color: '#36251F',
    fontSize: 32,
    fontWeight: '700',
    marginBottom: 14,
  },
  timeline: {
    gap: 10,
    paddingRight: 4,
  },
  milestoneCard: {
    width: 194,
    minHeight: 122,
    borderWidth: 1,
    borderColor: '#F0DCCB',
    borderRadius: 13,
    padding: 14,
    backgroundColor: '#FFF8F1',
  },
  milestoneDash: {
    width: 18,
    height: 3,
    backgroundColor: '#D56B31',
    marginBottom: 10,
  },
  milestoneYear: {
    color: '#A94E00',
    fontSize: 18,
    fontWeight: '800',
  },
  milestoneTitle: {
    color: '#3B2A22',
    fontSize: 14,
    fontWeight: '700',
    marginTop: 5,
  },
  milestoneDetail: {
    color: '#766B64',
    fontSize: 12,
    marginTop: 4,
  },
  biographyLayout: {
    paddingTop: 25,
    paddingBottom: 40,
  },
  biographyLayoutWide: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 28,
  },
  toc: {
    maxHeight: 270,
    padding: 14,
    borderRadius: 14,
    backgroundColor: '#FBF6F0',
    marginBottom: 22,
  },
  tocWide: {
    width: 250,
    maxHeight: 650,
    marginBottom: 0,
  },
  tocTitle: {
    color: '#35251F',
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 8,
  },
  tocList: {
    flexGrow: 0,
  },
  tocItem: {
    paddingVertical: 6,
  },
  tocText: {
    color: '#8D4827',
    fontSize: 13,
    lineHeight: 19,
  },
  biography: {
    flex: 1,
    minWidth: 0,
  },
  biographyTitle: {
    color: '#34231F',
    fontSize: 38,
    lineHeight: 48,
    fontWeight: '700',
    marginBottom: 10,
  },
  biographyIntro: {
    color: '#4C423C',
    fontSize: 16,
    lineHeight: 27,
  },
  detailsCard: {
    marginTop: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: '#F0DCCB',
    borderRadius: 14,
    backgroundColor: '#FFF8F1',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 14,
  },
  detailItem: {
    width: '48%',
  },
  detailLabel: {
    color: '#A94E00',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 4,
  },
  detailValue: {
    color: '#35251F',
    fontSize: 15,
    fontWeight: '700',
  },
  note: {
    marginTop: 18,
    padding: 13,
    color: '#765F4E',
    fontSize: 14,
    lineHeight: 23,
    borderLeftWidth: 3,
    borderLeftColor: '#D77937',
    backgroundColor: '#FFF8EB',
  },
  chapter: {
    paddingTop: 28,
  },
  chapterTitle: {
    color: '#60352A',
    fontSize: 24,
    lineHeight: 34,
    fontWeight: '700',
    marginBottom: 8,
  },
  chapterText: {
    color: '#403934',
    fontSize: 16,
    lineHeight: 28,
  },
});
