import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
  Dimensions,
  Image,
  Linking
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useGame } from '../context/GameContext';

const { width } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const { dreams, reminders } = useGame()
  // console.log('dreams', dreams);
  // console.log('reminders', reminders);

  const handleTermsPress = () => {
      Linking.openURL('https://savetra.digital/syncbet-policy'); 
    };

  return (
    <ImageBackground
      source={require('../../assets/background.png')}
      style={styles.background}
    >
      <SafeAreaView style={styles.container}>
        <View style={styles.wrapperButton}>
        <TouchableOpacity style={styles.newButton} onPress={() => navigation.navigate('AddDream')}>
          <Image source={require('../../assets/home/record.png')} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.newButton} onPress={() => navigation.navigate('AllDreams')}>
          <Image source={require('../../assets/home/your.png')} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.newButton} onPress={() => navigation.navigate('WakeUpTime')}>
          <Image source={require('../../assets/home/reminder.png')} />
        </TouchableOpacity>
      </View>
      </SafeAreaView>
        <TouchableOpacity style={styles.policyButton} onPress={handleTermsPress}>
          <Text style={styles.textLink}>Privacy Policy</Text>
        </TouchableOpacity>
      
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
    justifyContent: 'center',
  },
  wrapperButton: {
    gap: 20,
    alignItems: 'center',
  },
  policyButton: {
    marginTop: 'auto',
    alignItems: 'center',
    marginBottom: 60,
  },
  textLink: {
    fontSize: 20,
    color: '#fff'
  }
});

export default HomeScreen;