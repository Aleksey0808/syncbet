import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
  Image,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useGame } from '../context/GameContext';
import smileIcon from '../helper/smileIcon';
import Header from '../components/Header';

const AllDreamsScreen = ({ navigation }) => {
  const { dreams } = useGame();

  const renderItem = ({ item }) => {
    const iconObj = smileIcon.find((i) => i.id === item.inIcon);
    const formattedDate = new Date(item.createdAt).toLocaleDateString();

    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate('DreamInfo', { dreamId: item.id })}
      >
        <View style={styles.wrapper}>
        <View style={styles.leftSection}>
          {iconObj && <Image source={iconObj.iconOn || iconObj.icon} style={styles.icon} />}
        </View>
        <View style={styles.rightSection}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.date}>{formattedDate}</Text>
        </View>
        <Image source={require('../../assets/arrow.png')} />
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <ImageBackground
      source={require('../../assets/background.png')}
      style={styles.background}
    >
      <Header navigation={navigation} />
      <SafeAreaView style={styles.container}>
        <FlatList
          data={dreams}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
        />
      </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    padding: 20,
  },
  container: {
    flex: 1,
  },
  list: {
    marginTop: 20,
    paddingBottom: 40,
  },
  card: {
    justifyContent: 'space-between',
    marginBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
    paddingVertical: 10,
  },
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  leftSection: {
    marginRight: 12,
  },
  icon: {
    width: 40,
    height: 40,
  },
  rightSection: {
    flex: 1,
  },
  title: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '500',
  },
  date: {
    color: '#aaa',
    fontSize: 14,
    marginTop: 4,
  },
});

export default AllDreamsScreen;
