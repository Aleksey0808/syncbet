import React, { useEffect } from 'react';
import { StatusBar, Linking, Text } from 'react-native';
import * as Notifications from 'expo-notifications';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { GameProvider, useGame } from './src/context/GameContext';
import { navigationRef, replace } from './navigationRef';
import PreviewScreen from './src/screens/PreviewScreen';
import WelcomeScreen from './src/screens/WelcomeScreen';
import HomeScreen from './src/screens/HomeScreen';
import AddDreamScreen from './src/screens/AddDreamScreen';
import AllDreamsScreen from './src/screens/AllDreamsScreen';
import DreamInfoScreen from './src/screens/DreamInfoScreen';
import WakeUpTimeScreen from './src/screens/WakeUpTimeScreen';
import MorningScreen from './src/screens/MorningScreen';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

const Stack = createStackNavigator();

const NotificationHandler = () => {
  const { reminders } = useGame(); 

  useEffect(() => {
    const scheduleNotifications = async () => {
      await Notifications.cancelAllScheduledNotificationsAsync();

      for (const reminder of reminders) {
        const { time, title } = reminder;
        const [timePart, period] = time.split(' ');
        const [hours, minutes] = timePart.split(':').map(Number);
        let adjustedHours = period === 'PM' && hours !== 12 ? hours + 12 : hours;
        if (period === 'AM' && hours === 12) adjustedHours = 0;

        const now = new Date();
        const triggerDate = new Date();
        triggerDate.setHours(adjustedHours, minutes, 0, 0);
        if (triggerDate <= now) {
          triggerDate.setDate(now.getDate() + 1);
        }

        await Notifications.scheduleNotificationAsync({
          content: {
            title: 'Sleep reminder',
            body: title,
          },
          trigger: {
            date: triggerDate,
          },
        });
        console.log(`✅ The notification is scheduled for ${title} на ${time}`);
      }
    };

    if (reminders.length > 0) {
      scheduleNotifications();
    }
  }, [reminders]);

  return null; 
};

export default function App() {
  
  useEffect(() => {
    (async () => {
      const { status } = await Notifications.requestPermissionsAsync();
      if (status !== 'granted') {
        console.log('Notification permission not received');
      }
    })();
  }, []);

  useEffect(() => {
    const handleDeepLink = (url) => {
      if (!url || globalThis.__deeplinkRedirected) return;
      globalThis.__deeplinkRedirected = true;
      replace('Preview');
    };

    Linking.getInitialURL().then(handleDeepLink);
    const subscription = Linking.addEventListener('url', ({ url }) => handleDeepLink(url));
    return () => subscription.remove();
  }, []);

  return (
    <GameProvider>
      <NavigationContainer ref={navigationRef}>
        <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Preview" component={PreviewScreen} />
          <Stack.Screen name="Welcome" component={WelcomeScreen} />
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="AddDream" component={AddDreamScreen} />
          <Stack.Screen name="AllDreams" component={AllDreamsScreen} />
          <Stack.Screen name="DreamInfo" component={DreamInfoScreen} />
          <Stack.Screen name="WakeUpTime" component={WakeUpTimeScreen} />
          <Stack.Screen name="Morning" component={MorningScreen} />
        </Stack.Navigator>
        <NotificationHandler /> 
      </NavigationContainer>
    </GameProvider>
  );
}