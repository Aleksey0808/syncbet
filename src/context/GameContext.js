import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const GameContext = createContext();

export const GameProvider = ({ children }) => {
  const [dreams, setDreams] = useState([]); 
  const [reminders, setReminders] = useState([]); 

  // --- загрузка при старте
  useEffect(() => {
    const loadData = async () => {
      try {
        const savedDreams = await AsyncStorage.getItem('dreams');
        if (savedDreams) setDreams(JSON.parse(savedDreams));

        const savedReminders = await AsyncStorage.getItem('reminders');
        if (savedReminders) setReminders(JSON.parse(savedReminders));
      } catch (e) {
        console.log('Error loading data from AsyncStorage:', e);
        setDreams([]);
        setReminders([]);
      }
    };
    loadData();
  }, []);

  // --- сохранение при изменении
  useEffect(() => {
    const saveData = async () => {
      try {
        await AsyncStorage.setItem('dreams', JSON.stringify(dreams));
        await AsyncStorage.setItem('reminders', JSON.stringify(reminders));
      } catch (e) {
        console.log('Error saving data to AsyncStorage:', e);
      }
    };
    saveData();
  }, [dreams, reminders]);

  const addDream = (dream) => {
    const newDream = {
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      ...dream,
    };
    setDreams((prev) => [...prev, newDream]);
  };

  const addReminder = (reminder) => {
    const newReminder = {
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      ...reminder,
    };
    setReminders((prev) => [...prev, newReminder]);
  };
  
  const updateDream = (id, updatedFields) => {
    setDreams((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, ...updatedFields } : item
      )
    );
  };

  const deleteDream = (id) => {
    setDreams((prev) => prev.filter((item) => item.id !== id));
  };

  const deleteReminder = (id) => {
    setReminders((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <GameContext.Provider
      value={{
        dreams,
        reminders,
        addDream,
        addReminder,
        updateDream,
        deleteDream,
        deleteReminder,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => useContext(GameContext);
