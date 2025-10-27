import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useGame } from '../context/GameContext';
import smileIcon from '../helper/smileIcon';
import Header from '../components/Header';

const DreamInfoScreen = ({ navigation, route }) => {
  const { dreams } = useGame();
  const { dreamId } = route.params;
  const dream = dreams.find((d) => d.id === dreamId);

  if (!dream) {
    return (
      <View style={styles.center}>
        <Text style={{ color: '#fff' }}>Dream not found</Text>
      </View>
    );
  }

  const iconObj = smileIcon.find((i) => i.id === dream.inIcon);
  const formattedDate = new Date(dream.createdAt).toLocaleDateString();

  return (
    <ImageBackground
      source={require('../../assets/background.png')}
      style={styles.background}
    >
      <Header navigation={navigation} />
      <SafeAreaView style={styles.container}>
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.label}>Title</Text>
            <Text style={styles.value}>{dream.title}</Text>
          </View>
          {iconObj && (
            <Image source={iconObj.iconOn || iconObj.icon} style={styles.icon} />
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Date</Text>
          <Text style={styles.value}>{formattedDate}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Dream</Text>
          <Text style={styles.text}>{dream.text}</Text>
        </View>

        <TouchableOpacity
          style={styles.editButton}
          onPress={() => navigation.navigate('AddDream', { dream })}
        >
          <Image source={require('../../assets/edit.png')} />
        </TouchableOpacity>
      </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    padding: 20,
    backgroundColor: '#1C1C24',
  },
  container: {
    flex: 1,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 30,
  },
  label: {
    color: '#f3a804',
    fontSize: 18,
    fontWeight: '500',
    marginBottom: 6,
  },
  value: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '400',
  },
  icon: {
    width: 48,
    height: 48,
  },
  section: {
    marginBottom: 30,
  },
  text: {
    color: '#fff',
    fontSize: 16,
    lineHeight: 22,
  },
  editButton: {
    alignItems: 'center',
    marginTop: 'auto',
    marginBottom: 60,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1C1C24',
  },
});

export default DreamInfoScreen;
