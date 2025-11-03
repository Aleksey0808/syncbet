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

const AddDreamScreen = ({ navigation, route }) => {
  const { addDream, updateDream } = useGame()
  const dream = route.params?.dream; 
  const isEditing = !!dream;

  const [title, setTitle] = useState(dream?.title || '');
  const [text, setText] = useState(dream?.text || '');
  const [inIcon, setInIcon] = useState(dream?.inIcon || null);

  const onSave = () => {
    if (!title || !text) return;
    const dreamData = { title, text, inIcon };
    if (isEditing) {
      updateDream(dream.id, dreamData); 
    } else {
      addDream(dreamData); 
    }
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
        <Text style={styles.title}>Write your Dream</Text>
        <TextInput
          style={styles.inputTitle}
          placeholder='Title'
          placeholderTextColor={'#fff'}
          onChangeText={setTitle}
          value={title}
          returnKeyType="done"
          onSubmitEditing={Keyboard.dismiss}
        />

        <TextInput
          style={[styles.inputTitle, { height: 290 }]}
          placeholder='Description'
          placeholderTextColor={'#fff'}
          onChangeText={setText}
          multiline
          value={text}
          textAlignVertical="top"
          textAlign="left"
          blurOnSubmit={true}
          returnKeyType="done"
          onSubmitEditing={Keyboard.dismiss}
        />
        <View style={styles.wrapperIcon}>
          {smileIcon.map((item) => {
            return(
              <TouchableOpacity key={item.id} style={styles.newButton} onPress={() => setInIcon(item.id)}>
                <Image source={item.id === inIcon ? item.iconOn : item.icon} />
              </TouchableOpacity>
            )
          })}
        </View>
        <TouchableOpacity style={styles.saveButton} onPress={onSave}>
          <Image source={require('../../assets/add/save.png')} />
        </TouchableOpacity>
        </View>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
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
  title: {
    fontSize: 28,
    color: '#fff',
    textAlign: 'center',
    marginTop: 20,
    marginBottom: 40,
  },
  inputTitle: {
    width: '100%',
    height: 50,
    borderRadius: 10,
    backgroundColor: '#08025fff',
    paddingHorizontal: 15,
    marginBottom: 20,
    fontSize: 16,
    borderColor: '#d6da09',
    borderWidth: 1,
    color: '#fff'
  },
  wrapperIcon: {
    flexDirection: 'row',
    marginTop: 40,
    gap: 10,
  },
  saveButton: {
    marginTop: 'auto',
    marginBottom: 60
  },
});

export default AddDreamScreen;