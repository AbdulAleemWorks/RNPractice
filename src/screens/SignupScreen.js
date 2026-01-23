import { ImageBackground, StyleSheet, Text, View, StatusBar, TextInput, Pressable, TouchableOpacity, Alert, useColorScheme } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import Animated, { FadeInLeft, FadeInUp } from 'react-native-reanimated';
import { supabase } from '../lib/supabase';
import { getColors } from '../constants/colors';

export default function SignupScreen({ navigation }) {
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const colorScheme = useColorScheme();
  const isDarkMode = colorScheme === 'dark';
  const colors = getColors(isDarkMode);

  const handleSignup = async () => {
    // Validation
    if (!name || !username || !email || !password || !confirmPassword) {
      Alert.alert('Error', 'All fields are required');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    if (password.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters');
      return;
    }

    // Validate username format (alphanumeric and underscore, 3-20 chars)
    const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
    if (!usernameRegex.test(username)) {
      Alert.alert('Error', 'Username must be 3-20 characters and contain only letters, numbers, and underscores');
      return;
    }

    setLoading(true);

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          name: name.trim(),
          username: username.trim().toLowerCase(),
        },
      },
    });

    setLoading(false);

    if (error) {
      Alert.alert('Signup Error', error.message);
      return;
    }

    // ✅ Signup succeeded
    Alert.alert(
      'Account Created',
      'Please verify your email, then login.',
      [
        {
          text: 'OK',
          onPress: () => navigation.replace('Login'),
        },
      ]
    );
  };
  // Determine background image based on theme
  const backgroundImage = isDarkMode 
  ? require('../assets/images/background.jpg')
  : require('../assets/images/background-light.jpg');
  return (
    <View style={styles.container}>
      <StatusBar 
        barStyle={isDarkMode ? 'light-content' : 'dark-content'} 
      />
      <ImageBackground
        source={backgroundImage}
        style={styles.backgroundImage}
      >
        <SafeAreaView>
          <Animated.View style={{ justifyContent: 'center', alignItems: 'center' }}
            entering={FadeInLeft.duration(500)}>
            <Text style={[styles.heading, {color: isDarkMode ? '#fff' : '#00353b'}]}>Sign Up</Text>
          </Animated.View>

          <Animated.View entering={FadeInUp.delay(300).duration(300)}>
            <Text style={[styles.text, {color: isDarkMode ? '#fff' : '#00353b'}]}>Name</Text>
            <TextInput 
              placeholder='Please Enter Your Name' 
              style={[styles.input, {color: isDarkMode ? '#fff' : '#00353b'}]} 
              placeholderTextColor='#000'
              value={name}
              onChangeText={setName}
              autoCapitalize="words"
            />
          </Animated.View>

          <Animated.View entering={FadeInUp.delay(300).duration(500)}>
            <Text style={[styles.text, {color: isDarkMode ? '#fff' : '#00353b'}]}>Username</Text>
            <TextInput 
              placeholder='Choose a username' 
              style={[styles.input, {color: isDarkMode ? '#fff' : '#00353b'}]} 
              placeholderTextColor='#000'
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
            />
          </Animated.View>

          <Animated.View entering={FadeInUp.delay(300).duration(700)}>
            <Text style={[styles.text, {color: isDarkMode ? '#fff' : '#00353b'}]}>Email</Text>
            <TextInput
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
              placeholder='Enter your Email' style={[styles.input, {color: isDarkMode ? '#fff' : '#00353b'}]} placeholderTextColor='#000' />
          </Animated.View>

          <Animated.View entering={FadeInUp.delay(300).duration(1000)}>
            <Text
              style={[styles.text, {color: isDarkMode ? '#fff' : '#00353b'}]}>Password</Text>
            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder='Create a new Password'
              secureTextEntry={true}
              style={[styles.input, {color: isDarkMode ? '#fff' : '#00353b'}]}
              placeholderTextColor='#000' />
          </Animated.View>

          <Animated.View entering={FadeInUp.delay(300).duration(1200)}>
            <Text style={[styles.text, {color: isDarkMode ? '#fff' : '#00353b'}]}>Confirm Password</Text>
            <TextInput 
              placeholder='Confirm your Password' 
              secureTextEntry={true} 
              style={[styles.input, {color: isDarkMode ? '#fff' : '#00353b'}]} 
              placeholderTextColor='#000'
              value={confirmPassword}
              onChangeText={setConfirmPassword}
            />
          </Animated.View>

          {/* SignUp Custom Button */}
          <Animated.View entering={FadeInUp.delay(300).duration(1500)} >
            <View style={{ alignItems: 'center' }}>
              <TouchableOpacity style={[styles.button, {backgroundColor: isDarkMode ? "#00353bac" : "#003539ef"}]}
                onPress={handleSignup}
                disabled={loading}>
                <Text
                  style={{ color: 'white', fontSize: 20, fontWeight: 'bold', margin: 10, marginHorizontal: 30 }} >{loading ? 'Signing up...' : 'Sign Up'}</Text>
              </TouchableOpacity>
            </View>
            {/* Login Section */}
            <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: 20 }}>
              <Text style={{ color: isDarkMode ? '#fff' : '#000', fontSize: 16 }}>Already have an account? </Text>
              <Pressable onPress={() => { navigation.navigate('Login'); }}>
                <Text style={{ color: '#fff', fontSize: 16, fontWeight: 'bold', textDecorationLine: 'underline' }}> Login</Text>
              </Pressable>
            </View>
          </Animated.View>
        </SafeAreaView>

      </ImageBackground>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  backgroundImage: {
    flex: 1,
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center'
  },
  input: {
    backgroundColor: '#ffffffb0',
    marginBottom: 20,
    paddingHorizontal: 10,
    borderRadius: 5,
    width: 300,
    height: 50,
  },
  text: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 3,
  },
  heading: {
    fontSize: 50,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#00353bac',
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderBlockStartColor: '#003439e4',
    borderRadius: 10,
    marginTop: 10,
    borderWidth: 2,
    borderColor: '#fff',
    width: '50%'
  },
})