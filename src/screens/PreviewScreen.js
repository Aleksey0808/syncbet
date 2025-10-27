
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  ImageBackground,
  Image,
  ActivityIndicator
} from 'react-native';
// import * as Updates from "expo-updates";
import * as Progress from 'react-native-progress';
import { SafeAreaView } from 'react-native-safe-area-context';

const PreviewScreen = ({ navigation }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 1) {
          clearInterval(interval); 
          return 1;
        }
        return prev + 0.1; 
      });
    }, 550);

    return () => clearInterval(interval); 
  }, []);
  
  // async function updatetext() {
  //   const res = await Updates.checkForUpdateAsync();
  //   if (res.isAvailable) {
  //     await Updates.fetchUpdateAsync();
  //     await Updates.reloadAsync();
  //   }
  // }

  // useEffect(() => {
  //   updatetext();
  // }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.navigate('Home');
    }, 6000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
      <SafeAreaView style={styles.safeContainer}>
          <ImageBackground
            source={require('../../assets/loading.png')}
            style={styles.backgroundImg}
          >
              {/* <Text style={{fontSize: 24, color: '#fff', marginBottom: 40,}} >Updates...</Text>  */}
            <View style={styles.progressContainer}>
              <Progress.Bar
                progress={progress}
                width={140}
                height={10}
                color="#1404f3ff"
                unfilledColor="#000"
                borderWidth={1}
                borderColor="#fff"
                borderRadius={10}
                animated={true}
              />
            </View>
          </ImageBackground>
      </SafeAreaView>
    );
  };
  
  export default PreviewScreen;
  
  const styles = StyleSheet.create({
    safeContainer: { 
      flex: 1, 
      backgroundColor: '#000' 
    },
    keyboardContainer: { 
      flex: 1 
    },
    backgroundImg: { 
      flex: 1, 
      justifyContent: 'flex-end',
      alignItems: 'center',
    },
    progressContainer: { 
      alignItems: 'center', 
      marginBottom: 80, 
      marginRight: 20 
    },
  });
  