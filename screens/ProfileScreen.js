// screens/ProfileScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Image,
  ScrollView,
  Modal
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen({ currentUser, setIsLoggedIn }) {
  const [profilePic, setProfilePic] = useState(currentUser?.avatar || null);
  const [isDark, setIsDark] = useState(false);
  const [showAbout, setShowAbout] = useState(false);

  const aboutInfo = {
    fullName: "Hael Uy",
    submittedTo: "Jay Ian Camelotes",
    bio: "Hi! I am Hael Uy, a 2nd-year BSIT student who loves programming, basketball, and learning new technologies.",
    address: "Trinidad, Bohol (optional)",
  };

  const theme = {
    background: isDark ? '#121212' : '#F9FAFB',
    card: isDark ? '#1E1E1E' : '#FFFFFF',
    text: isDark ? '#E0E0E0' : '#1C1C1E',
    placeholder: isDark ? '#999' : '#888',
    accent: '#007AFF',
    logout: '#FF3B30',
    shadow: isDark ? '#000' : '#AAA',
  };

  const takeSelfie = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Permission required', 'Please allow camera access.');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      setProfilePic(result.assets[0].uri);
      try {
        const { updateUserProfile } = await import('../utils/db');
        await updateUserProfile(currentUser.id, result.assets[0].uri);
        Alert.alert('Success', 'Profile picture updated!');
      } catch (error) {
        Alert.alert('Error', 'Failed to update profile picture');
      }
    }
  };

  const pickFromGallery = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Permission required', 'Please allow gallery access.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      setProfilePic(result.assets[0].uri);
      try {
        const { updateUserProfile } = await import('../utils/db');
        await updateUserProfile(currentUser.id, result.assets[0].uri);
        Alert.alert('Success', 'Profile picture updated!');
      } catch (error) {
        Alert.alert('Error', 'Failed to update profile picture');
      }
    }
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Logout', 
          style: 'destructive',
          onPress: () => setIsLoggedIn(false)
        }
      ]
    );
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>

      {/* Dark Mode Toggle */}
      <TouchableOpacity 
        style={styles.darkModeButton} 
        onPress={() => setIsDark(!isDark)}
      >
        <Ionicons 
          name={isDark ? "sunny-outline" : "moon-outline"} 
          size={24} 
          color={theme.accent} 
        />
      </TouchableOpacity>

      {/* Profile Header */}
      <View style={[styles.header, { backgroundColor: theme.card, shadowColor: theme.shadow }]}>
        <View style={styles.avatarContainer}>
          {profilePic ? (
            <Image source={{ uri: profilePic }} style={styles.avatar} />
          ) : (
            <View style={styles.avatarPlaceholder}>
              <Ionicons name="person" size={50} color="#666" />
            </View>
          )}
          
          <TouchableOpacity style={[styles.cameraButton, { backgroundColor: theme.accent }]} onPress={takeSelfie}>
            <Ionicons name="camera" size={20} color="#fff" />
          </TouchableOpacity>
        </View>
        
        <Text style={[styles.username, { color: theme.text }]}>{currentUser?.username}</Text>
        <Text style={[styles.email, { color: theme.placeholder }]}>{currentUser?.email}</Text>
      </View>

      {/* Action Buttons */}
      <View style={styles.actions}>
        <TouchableOpacity style={[styles.actionButton, { backgroundColor: theme.card, shadowColor: theme.shadow }]} onPress={takeSelfie}>
          <Ionicons name="camera-outline" size={24} color={theme.accent} />
          <Text style={[styles.actionText, { color: theme.text }]}>Take Selfie</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.actionButton, { backgroundColor: theme.card, shadowColor: theme.shadow }]} onPress={pickFromGallery}>
          <Ionicons name="image-outline" size={24} color={theme.accent} />
          <Text style={[styles.actionText, { color: theme.text }]}>Choose from Gallery</Text>
        </TouchableOpacity>

        {/* NEW About Button */}
        <TouchableOpacity 
          style={[styles.actionButton, { backgroundColor: theme.card, shadowColor: theme.shadow }]} 
          onPress={() => setShowAbout(true)}
        >
          <Ionicons name="information-circle-outline" size={24} color={theme.accent} />
          <Text style={[styles.actionText, { color: theme.text }]}>About / Info</Text>
        </TouchableOpacity>
      </View>

      {/* Logout Button */}
      <TouchableOpacity style={[styles.logoutButton, { borderColor: theme.shadow }]} onPress={handleLogout}>
        <Ionicons name="log-out-outline" size={24} color={theme.logout} />
        <Text style={[styles.logoutText, { color: theme.logout }]}>Logout</Text>
      </TouchableOpacity>

      {/* ABOUT MODAL */}
      <Modal visible={showAbout} animationType="slide">
        <ScrollView style={{ padding: 20, backgroundColor: theme.background }}>
          <Text style={{ fontSize: 24, fontWeight: "700", marginBottom: 20, color: theme.text }}>
            About / Profile Information
          </Text>

          <View style={{
            backgroundColor: theme.card,
            padding: 20,
            borderRadius: 16,
            alignItems: "center",
            shadowColor: theme.shadow,
            shadowOpacity: 0.15,
            shadowRadius: 6,
            elevation: 4
          }}>

            {/* Picture */}
            {profilePic ? (
              <Image 
                source={{ uri: profilePic }} 
                style={{ width: 140, height: 140, borderRadius: 70, marginBottom: 20 }}
              />
            ) : (
              <View 
                style={{
                  width: 140,
                  height: 140,
                  borderRadius: 70,
                  backgroundColor: "#ccc",
                  justifyContent: "center",
                  alignItems: "center",
                  marginBottom: 20
                }}
              >
                <Ionicons name="person" size={60} color="#666" />
              </View>
            )}

            {/* Information */}
            <Text style={{ fontWeight: "700", fontSize: 16, color: theme.text }}>Author / Submitted by:</Text>
            <Text style={{ marginBottom: 12, color: theme.text }}>{aboutInfo.fullName}</Text>

            <Text style={{ fontWeight: "700", fontSize: 16, color: theme.text }}>Submitted To:</Text>
            <Text style={{ marginBottom: 12, color: theme.text }}>{aboutInfo.submittedTo}</Text>

            <Text style={{ fontWeight: "700", fontSize: 16, color: theme.text }}>Short Bio:</Text>
            <Text style={{ marginBottom: 12, color: theme.text }}>{aboutInfo.bio}</Text>

            <Text style={{ fontWeight: "700", fontSize: 16, color: theme.text }}>Address (Optional):</Text>
            <Text style={{ marginBottom: 12, color: theme.text }}>{aboutInfo.address}</Text>

          </View>

          {/* Close Button */}
          <TouchableOpacity
            style={{
              marginTop: 30,
              backgroundColor: theme.accent,
              paddingVertical: 14,
              borderRadius: 12,
              alignItems: "center"
            }}
            onPress={() => setShowAbout(false)}
          >
            <Text style={{ color: "#fff", fontSize: 16, fontWeight: "600" }}>Close</Text>
          </TouchableOpacity>
        </ScrollView>
      </Modal>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  darkModeButton: {
    position: 'absolute',
    top: 40,
    right: 20,
    zIndex: 10,
    backgroundColor: '#E0E0E0',
    padding: 10,
    borderRadius: 20,
    elevation: 3,
  },
  header: {
    alignItems: 'center',
    padding: 25,
    borderRadius: 20,
    margin: 20,
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 5,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 15,
  },
  avatar: {
    width: 130,
    height: 130,
    borderRadius: 65,
  },
  avatarPlaceholder: {
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cameraButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#fff',
  },
  username: { fontSize: 26, fontWeight: 'bold', marginBottom: 5 },
  email: { fontSize: 16 },
  actions: { paddingHorizontal: 20, marginTop: 20 },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 14,
    marginBottom: 12,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  actionText: { marginLeft: 15, fontSize: 16, fontWeight: '500' },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    marginHorizontal: 20,
    marginTop: 30,
    borderWidth: 1,
    borderRadius: 14,
  },
  logoutText: { marginLeft: 10, fontSize: 16, fontWeight: '600' },
});