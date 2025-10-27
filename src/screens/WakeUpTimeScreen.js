import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
  Image
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../components/Header';

const WakeUpTimeScreen = ({ navigation }) => {
  const [hour, setHour] = useState(6);
  const [minute, setMinute] = useState(10);
  const [period, setPeriod] = useState('AM');

  const increaseHour = () => setHour((prev) => (prev % 12) + 1);
  const decreaseHour = () => setHour((prev) => (prev - 1 <= 0 ? 12 : prev - 1));
  const increaseMinute = () => setMinute((prev) => (prev + 1) % 60);
  const decreaseMinute = () => setMinute((prev) => (prev - 1 < 0 ? 59 : prev - 1));

  const handleSetTime = () => {
    const formatted = `${hour.toString().padStart(2, '0')}:${minute
      .toString()
      .padStart(2, '0')} ${period}`;
    console.log('Wake-up time set:', formatted);
    navigation.navigate('Morning', { wakeUpTime: formatted }); 
  };

  return (
    <ImageBackground
      source={require('../../assets/background.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <Header navigation={navigation} />
      <SafeAreaView style={styles.container}>

      <Text style={styles.title}>When do you{'\n'}usually wake up?</Text>

      <View style={styles.timeBox}>
        <View style={styles.selector}>
          <TouchableOpacity onPress={increaseHour}>
            <Icon name="chevron-up" size={20} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.timeText}>{hour.toString().padStart(2, '0')}</Text>
          <TouchableOpacity onPress={decreaseHour}>
            <Icon name="chevron-down" size={20} color="#fff" />
          </TouchableOpacity>
        </View>

        <Text style={styles.colon}>:</Text>

        <View style={styles.selector}>
          <TouchableOpacity onPress={increaseMinute}>
            <Icon name="chevron-up" size={20} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.timeText}>{minute.toString().padStart(2, '0')}</Text>
          <TouchableOpacity onPress={decreaseMinute}>
            <Icon name="chevron-down" size={20} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.periodBox}>
        <TouchableOpacity
          style={[
            styles.periodButton,
            period === 'AM' && styles.periodButtonActive,
          ]}
          onPress={() => setPeriod('AM')}
        >
          <Text
            style={[
              styles.periodText,
              period === 'AM' && styles.periodTextActive,
            ]}
          >
            AM
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.periodButton,
            period === 'PM' && styles.periodButtonActive,
          ]}
          onPress={() => setPeriod('PM')}
        >
          <Text
            style={[
              styles.periodText,
              period === 'PM' && styles.periodTextActive,
            ]}
          >
            PM
          </Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.setButton} onPress={handleSetTime}>
        <Image source={require('../../assets/setTime.png')} />
      </TouchableOpacity>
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
    alignItems: 'center',
    
  },
  title: {
    fontSize: 24,
    color: '#fff',
    textAlign: 'center',
    fontWeight: '500',
    marginTop: 20,
    marginBottom: 40,
  },
  timeBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#08025fff',
    borderRadius: 10,
    paddingHorizontal: 25,
    paddingVertical: 15,
    marginBottom: 15,
  },
  selector: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  timeText: {
    fontSize: 32,
    color: '#fff',
    fontWeight: '500',
    marginVertical: 5,
  },
  colon: {
    color: '#fff',
    fontSize: 32,
    marginHorizontal: 10,
  },
  periodBox: {
    flexDirection: 'row',
    backgroundColor: '#08025fff',
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 40,
  },
  periodButton: {
    paddingVertical: 8,
    paddingHorizontal: 25,
  },
  periodButtonActive: {
    backgroundColor: '#4239c6ff',
  },
  periodText: {
    color: '#aaa',
    fontSize: 16,
  },
  periodTextActive: {
    color: '#fff',
  },
  setButton: {
    marginTop: 'auto',
    marginBottom: 60,
  },
});

export default WakeUpTimeScreen;
