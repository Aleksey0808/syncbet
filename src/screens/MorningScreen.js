import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
  Dimensions,
  Image,
  TextInput,
  TouchableWithoutFeedback, 
  Keyboard,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../components/Header';
import smileIcon from '../helper/smileIcon';
import { useGame } from '../context/GameContext';

const { width } = Dimensions.get('window');

const MorningScreen = ({ navigation, route }) => {
  const wakeUpTime = route.params?.wakeUpTime;
  console.log(wakeUpTime)
  const { addReminder } = useGame();

  const [title, setTitle] = useState('');

  const onSave = () => {
    if (!title) return;
    const dreamData = { title };
      const reminderData = { time: wakeUpTime, title };
      addReminder(reminderData);
      navigation.navigate('Home')
  };

  return (
    <ImageBackground
      source={require('../../assets/background.png')}
      style={styles.background}
    >
      <Header navigation={navigation} />
      <SafeAreaView style={styles.container}>
        <KeyboardAvoidingView
                  style={{ flex: 1, alignItems: 'center' }}
                  behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                  keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0}
                >
                <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
                  <View style={{ flex: 1, alignItems: 'center', width: '100%' }}>
        <Image style={styles.startLeft} source={require('../../assets/startLeft.png')} />
        <Image style={styles.startRight} source={require('../../assets/startRight.png')} />
        <Text style={styles.title}>Morning Reflection</Text>
        <Text style={styles.text}>Remember your dream? Write it down while it’s still fresh</Text>
        <TextInput
          style={styles.inputTitle}
          placeholder='I dreamed that...'
          placeholderTextColor={'#fff'}
          onChangeText={setTitle}
          value={title}
          textAlignVertical="top" 
          textAlign="left"
        />
        
        </View>
                </TouchableWithoutFeedback>
              </KeyboardAvoidingView>
          <View style={styles.saveButton}>
          <TouchableOpacity onPress={onSave}>
            <Image source={require('../../assets/add/save.png')} />
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    padding: 20,
    backgroundColor: '#1C1C24',
    // justifyContent: 'center'
  },
  container: {
    flex: 1,
    // alignItems: 'center',
    
  },
  startRight: {
    position: 'absolute',
    top: 10,
    right: 20,
  },
  startLeft: {
    position: 'absolute',
    top: 10,
    left: 20,
  },
  title: {
    fontSize: 38,
    color: '#fff',
    textAlign: 'center',
    marginTop: 60,
    marginBottom: 40,
    paddingHorizontal: 30,
  },
  text: {
    fontSize: 20,
    color: '#fff',
    textAlign: 'center',
    marginBottom: 20,
  },
  inputTitle: {
    width: '100%',
    height: 90,
    borderRadius: 10,
    backgroundColor: '#08025fff',
    paddingHorizontal: 15,
    marginBottom: 20,
    fontSize: 16,
    borderColor: '#d6da09',
    borderWidth: 1,
    color: '#fff'
  },
  saveButton: {
    marginTop: 'auto',
    marginBottom: 60,
    width: '100%',
    alignItems: 'center'
  },
});

export default MorningScreen;