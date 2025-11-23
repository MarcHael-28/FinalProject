// AboutProfileButton.js
import React, { useState } from "react";
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
  Platform,
  Alert,
} from "react-native";

/*
  Usage:
  <AboutProfileButton
    fullName="Hael Uy" // default provided
    submittedTo="Jay Ian Camelotes"
    bio="Short bio here..."
    address="Optional address here"
  />

  Image upload:
  - For bare React Native, use react-native-image-picker (example below).
  - For Expo, use expo-image-picker (notes below).
*/

const AboutProfileButton = ({
  fullName = "Hael Uy",
  submittedTo = "Jay Ian Camelotes",
  bio = "Hi — I'm a 3nd-year BSIT student learning app development. I enjoy basketball, learning Java, and building simple useful apps.",
  address = "", // optional
}) => {
  const [visible, setVisible] = useState(false);
  const [photoUri, setPhotoUri] = useState(null);

  // NOTE: this function is a stub. Replace with your image-picker implementation.
  const pickImage = async () => {
    // If you are using react-native-image-picker (bare RN), install and use like:
    // import { launchImageLibrary } from 'react-native-image-picker';
    // const res = await launchImageLibrary({mediaType: 'photo', quality: 0.8});
    // if (res.didCancel) return;
    // if (res.assets && res.assets.length) setPhotoUri(res.assets[0].uri);

    // For now, show an instruction alert so you know to plug in an image picker.
    Alert.alert(
      "Add Photo",
      "Hook your image picker here. Use react-native-image-picker (bare RN) or expo-image-picker (Expo)."
    );
  };

  return (
    <View>
      <TouchableOpacity
        style={styles.button}
        onPress={() => setVisible(true)}
        activeOpacity={0.8}
      >
        <Text style={styles.buttonText}>About / Profile</Text>
      </TouchableOpacity>

      <Modal
        visible={visible}
        animationType="slide"
        onRequestClose={() => setVisible(false)}
      >
        <ScrollView contentContainerStyle={styles.modalContainer}>
          <Text style={styles.heading}>About / Profile</Text>

          <View style={styles.card}>
            <TouchableOpacity onPress={pickImage} style={styles.photoWrapper}>
              {photoUri ? (
                <Image source={{ uri: photoUri }} style={styles.photo} />
              ) : (
                <View style={styles.placeholder}>
                  <Text style={styles.placeholderText}>Tap to add photo 🖼️</Text>
                </View>
              )}
            </TouchableOpacity>

            <View style={styles.info}>
              <Text style={styles.label}>
                Author / Submitted by:
              </Text>
              <Text style={styles.value}>{fullName}</Text>

              <Text style={styles.label}>Submitted To:</Text>
              <Text style={styles.value}>{submittedTo}</Text>

              <Text style={styles.label}>Short bio 📝</Text>
              <Text style={styles.value}>{bio}</Text>

              {address ? (
                <>
                  <Text style={styles.label}>Address 🏡</Text>
                  <Text style={styles.value}>{address}</Text>
                </>
              ) : null}
            </View>
          </View>

          <TouchableOpacity
            style={[styles.button, styles.closeButton]}
            onPress={() => setVisible(false)}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>Close</Text>
          </TouchableOpacity>

          <Text style={styles.hint}>
            Tip: Tap the photo area to upload or replace your picture.
          </Text>
        </ScrollView>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#2563eb",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    alignSelf: "flex-start",
    margin: 10,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
  },
  modalContainer: {
    padding: 20,
    paddingBottom: 40,
  },
  heading: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 16,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 4,
  },
  photoWrapper: {
    alignSelf: "center",
    marginBottom: 12,
  },
  photo: {
    width: 140,
    height: 140,
    borderRadius: 70,
  },
  placeholder: {
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 1,
    borderColor: "#ddd",
    justifyContent: "center",
    alignItems: "center",
  },
  placeholderText: {
    textAlign: "center",
    paddingHorizontal: 8,
  },
  info: {
    marginTop: 6,
  },
  label: {
    fontWeight: "700",
    marginTop: 10,
  },
  value: {
    marginTop: 4,
    lineHeight: 20,
  },
  closeButton: {
    marginTop: 18,
    alignSelf: "center",
    width: "50%",
  },
  hint: {
    marginTop: 12,
    color: "#444",
    fontSize: 12,
    textAlign: "center",
  },
});

export default AboutProfileButton;