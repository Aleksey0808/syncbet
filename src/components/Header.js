// src/components/Header.js
import React from 'react';
import { View, Image, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

const Header = ({ navigation }) => {

  return (
    <View style={styles.container}>
        <TouchableOpacity  
          style={styles.backButton}
          onPress={() => {
            navigation.goBack();
          }}>
            <Image source={require('../../assets/back.png')} />
        </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    justifyContent: 'space-between',
    paddingVertical: 15,
    // paddingHorizontal: 20,
    marginTop: 20,
    marginBottom: -60,
  },
  backButton: {
    padding: 5,
    zIndex: 999,
  },
});

export default Header;
