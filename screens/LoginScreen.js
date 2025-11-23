import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView
} from 'react-native';

export default function LoginScreen({ navigation, setIsLoggedIn, setCurrentUser }) {
  const [emailOrUsername, setEmailOrUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    if (!emailOrUsername || !password) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }

    try {
      const { loginUser } = await import('../utils/db');
      const user = await loginUser(emailOrUsername, password);
      setCurrentUser(user);
      setIsLoggedIn(true);
    } catch (error) {
      Alert.alert('Login Failed', error.message);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Text style={styles.title}>Login</Text>

        <TextInput
          style={styles.input}
          placeholder="Email or Username"
          value={emailOrUsername}
          onChangeText={setEmailOrUsername}
          autoCapitalize="none"
        />

        <TextInput
          style={styles.input}
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('Register')}>
          <Text style={styles.link}>Don't have an account? Register</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F1DE'
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20
  },
  title: {
    fontSize: 36,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 40,
    color: '#3D405B',
    fontFamily: 'sans-serif-medium'
  },
  input: {
    borderWidth: 1,
    borderColor: '#E07A5F',
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    fontSize: 17,
    backgroundColor: '#FFF',
    fontFamily: 'sans-serif-light'
  },
  button: {
    backgroundColor: '#81B29A',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 15,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4
  },
  buttonText: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: '700',
    fontFamily: 'sans-serif'
  },
  link: {
    color: '#3D405B',
    textAlign: 'center',
    fontSize: 16,
    fontFamily: 'sans-serif-medium'
  }
});