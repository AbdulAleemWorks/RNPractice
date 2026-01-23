import { ImageBackground, StyleSheet, Text, View, StatusBar, TextInput, Pressable, TouchableOpacity, Alert, useColorScheme } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import Animated,{ FadeInLeft, FadeInUp } from 'react-native-reanimated';
import { supabase } from '../lib/supabase';
import { getColors } from '../constants/colors';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const colorScheme = useColorScheme();
  const isDarkMode = colorScheme === 'dark';
  const colors = getColors(isDarkMode);

  const handleLogin = async () => {
    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      Alert.alert('Login Error', error.message);
    } else {
      Alert.alert('Success', 'Logged in successfully');
    }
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
            <Text style={[styles.heading, {color: isDarkMode ? '#fff' : '#00353b'}]}>Login</Text>
          </Animated.View>
          <Animated.View entering={FadeInUp.delay(300).duration(600)}>
            <Text style={[styles.text, {color: isDarkMode ? '#fff' : '#00353b'}]}>Email</Text>
            <TextInput 
              placeholder='Email' 
              style={[styles.input, {color: isDarkMode ? '#fff' : '#00353b'}]} 
              placeholderTextColor='#000'
              value={email}
              onChangeText={setEmail}               
            />
          </Animated.View>


          <Animated.View entering={FadeInUp.delay(300).duration(900)}>
            <Text style={[styles.text, {color: isDarkMode ? '#fff' : '#00353b'}]}>Password</Text>
            <TextInput 
              placeholder='Password' 
              secureTextEntry={true} 
              style={[styles.input, {color: isDarkMode ? '#fff' : '#00353b'}]} 
              placeholderTextColor='#000'
              value={password}
              onChangeText={setPassword}
            />
          </Animated.View>
          {/* Login Custom Button */}
          <Animated.View entering={FadeInUp.delay(300).duration(1200)} >
            <View style={{ alignItems : 'center'}}>
                <TouchableOpacity 
                  style={[styles.button, {backgroundColor: isDarkMode ? "#00353bac" : "#003539ef"}]} 
                  onPress={handleLogin}
                  disabled={loading}>
                  <Text style={{ color: 'white', fontSize: 20, fontWeight: 'bold' , margin:10, marginHorizontal:30}} >{loading ? 'Logging in...' : 'Login'}</Text>
                </TouchableOpacity>
            </View>
            {/* Signup Section */}
            <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: 20 }}>
              <Text style={{ color: isDarkMode ? '#fff' : '#000', fontSize: 16 }}>Don't have an account? </Text>
              <Pressable onPress={() => {navigation.navigate('Signup');}}>
                <Text style={{ color: '#fff', fontSize: 16, fontWeight: 'bold' , textDecorationLine: 'underline' }}> Sign Up</Text>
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
    borderBlockStartColor:'#003439e4',
    borderRadius: 10,
    marginTop: 10,
    borderWidth: 2,
    borderColor: '#fff',
    width: '50%'
  },
})