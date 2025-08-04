//Mobile/screens/WelcomeScreen.jsx
import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Pressable,
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../Redux/Slice/UserSlice';

const WelcomeScreen = ({ navigation }) => {
  const { userInfo } = useSelector((state) => state.user);
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout()).then((result) => {
      if (result.type === 'user/logout/fulfilled') {
        navigation.navigate('Login');
      }
    });
    setDropdownVisible(false);
  };

  return (
    <View style={styles.container}>
      {userInfo && (
        <TouchableOpacity
          style={styles.profileContainer}
          onPress={() => setDropdownVisible(true)}
        >
          <Image
            source={{ uri: userInfo.profilePicture || 'default_image_url' }}
            style={styles.profileImage}
          />
        </TouchableOpacity>
      )}
      {userInfo && (
        <Text style={styles.welcomeText}>Welcome, {userInfo.name}</Text>
      )}
      <Modal
        animationType="slide"
        transparent={true}
        visible={dropdownVisible}
        onRequestClose={() => setDropdownVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.dropdown}>
            <Pressable
              style={styles.dropdownItem}
              onPress={() => {
                setDropdownVisible(false);
                navigation.navigate('ViewProfile');
              }}
            >
              <Text>View Profile</Text>
            </Pressable>
            <Pressable
              style={styles.dropdownItem}
              onPress={handleLogout}
            >
              <Text>Logout</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileContainer: {
    position: 'absolute',
    top: 50,
    right: 20,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  profileImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  welcomeText: {
    fontSize: 28,
    fontWeight: '600',
    color: '#1A1A1A',
    letterSpacing: 0.5,
    marginTop: 20,
    textAlign: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dropdown: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 15,
    width: '80%',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
  dropdownItem: {
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderRadius: 8,
    marginVertical: 5,
    backgroundColor: '#F8F9FA',
  },
  dropdownItemText: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
});

export default WelcomeScreen;