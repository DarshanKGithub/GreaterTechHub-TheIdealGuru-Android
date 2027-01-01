import React from 'react';
import {
  Modal,
  View,
  Text,
  Pressable,
  StyleSheet,
  ScrollView,
} from 'react-native';

const menuItems = [
  'Learn',
  'Careers',
  'Student Services',
  'Services',
  'Student Registration',
  'Membership',
  'About Us',
  'Inspiration',
  'Contact Us',
];

export default function MenuDrawer({ visible, onClose }) {
  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.drawer}>
          <View style={styles.top}>
            <Text style={styles.logo}>TheIdealGuru</Text>

            <Pressable onPress={onClose}>
              <Text style={styles.close}>✕</Text>
            </Pressable>
          </View>

          <ScrollView>
            {menuItems.map((item, index) => (
              <Pressable
                key={index}
                style={styles.menuItem}
                onPress={onClose}
              >
                <Text style={styles.menuText}>{item}</Text>
              </Pressable>
            ))}

            <View style={styles.buttons}>
              <Text style={styles.login}>Sign In</Text>
              <Text style={styles.register}>Create Account</Text>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  drawer: {
    width: '82%',
    height: '100%',
    backgroundColor: '#FFFFFF',
    padding: 22,
  },
  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
  },
  logo: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#25221F',
  },
  close: {
    fontSize: 25,
    color: '#25221F',
  },
  menuItem: {
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },
  menuText: {
    fontSize: 16,
    color: '#25221F',
  },
  buttons: {
    marginTop: 25,
    gap: 20,
  },
  login: {
    fontSize: 16,
    color: '#25221F',
  },
  register: {
    backgroundColor: '#F58220',
    color: '#FFFFFF',
    padding: 14,
    textAlign: 'center',
    borderRadius: 5,
    overflow: 'hidden',
  },
});
