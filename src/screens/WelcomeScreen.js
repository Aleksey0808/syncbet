import React, { useState } from 'react';
import {
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
  ScrollView
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('window');

const WelcomeScreen = ({ navigation }) => {

  return (
    <ImageBackground source={require('../../assets/background.png')} style={styles.background}>
        <SafeAreaView style={styles.container}>
          <Image style={{marginTop: 60,}} source={require('../../assets/welcome/image.png')} />
          <Text style={styles.title}>   
              Sync your dreams, emotions, and inner world.
            </Text>
          <TouchableOpacity style={styles.nextButton} onPress={() => {
                navigation.navigate('Home');
              }}>
                <Image source={require('../../assets/welcome/start.png')} />
          </TouchableOpacity>
      </SafeAreaView>
      </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 20,
    backgroundColor: '#1C1C24',
    
  },
  container: {
    flex: 1,
    marginTop: -20,
    alignItems: 'center'
  },
  title: {
    fontSize: 32,
    color: '#fff',
    // fontWeight: 900,
    textAlign: 'center',
    marginTop: 60,
    paddingHorizontal: 20,
  },
  nextButton: {
    marginTop: 'auto',
    marginBottom: 40,
  },
});

export default WelcomeScreen;