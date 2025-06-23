import React, { useState, useEffect } from 'react';
import { View, Text, Button } from 'react-native';
import { Calendar } from 'react-native-calendars';
import { MarkedDates } from 'react-native-calendars/src/types';
import { getJournalEntries, JournalEntry, Mood, resetAllData, DEV_setNewPromptFlag } from '../utils/storage';
import { useColorScheme } from 'nativewind';
import { Colors } from '../../constants/Colors';
import { useIsFocused } from '@react-navigation/native';

const moodColors: { [key in Mood]: { backgroundColor: string; textColor: string } } = {
  rad: { backgroundColor: '#4ade80', textColor: 'white' },    // green-400
  good: { backgroundColor: '#a3e635', textColor: 'white' },   // lime-400
  meh: { backgroundColor: '#facc15', textColor: 'white' },    // yellow-400
  bad: { backgroundColor: '#fb923c', textColor: 'white' },    // orange-400
  awful: { backgroundColor: '#f87171', textColor: 'white' },  // red-400
};

const MoodCalendarScreen: React.FC = () => {
  const { colorScheme } = useColorScheme();
  const isFocused = useIsFocused();
  const [markedDates, setMarkedDates] = useState<MarkedDates>({});

  const fetchAndSetEntries = async () => {
    const entries: JournalEntry[] = await getJournalEntries();
    const newMarkedDates: MarkedDates = {};

    entries.forEach((entry) => {
      const dateString = new Date(entry.date).toISOString().split('T')[0];
      const moodConfig = moodColors[entry.mood];

      newMarkedDates[dateString] = {
        selected: true,
        selectedColor: moodConfig.backgroundColor,
        customStyles: {
          container: {
            backgroundColor: moodConfig.backgroundColor,
            borderRadius: 8,
          },
          text: {
            color: moodConfig.textColor,
            fontWeight: 'bold',
          },
        },
      };
    });

    setMarkedDates(newMarkedDates);
  };

  useEffect(() => {
    if (isFocused) {
      fetchAndSetEntries();
    }
  }, [isFocused]);

  const theme = {
    calendarBackground: colorScheme === 'dark' ? Colors.dark.background : Colors.light.background,
    textSectionTitleColor: colorScheme === 'dark' ? '#b6c1cd' : '#2d4150',
    textSectionTitleDisabledColor: colorScheme === 'dark' ? '#d9e1e8' : '#a9b2c2',
    selectedDayBackgroundColor: '#00adf5',
    selectedDayTextColor: '#ffffff',
    todayTextColor: '#00adf5',
    dayTextColor: colorScheme === 'dark' ? Colors.dark.text : Colors.light.text,
    textDisabledColor: colorScheme === 'dark' ? '#5A5A5A' : '#d9e1e8',
    dotColor: '#00adf5',
    selectedDotColor: '#ffffff',
    arrowColor: '#00adf5',
    disabledArrowColor: colorScheme === 'dark' ? '#d9e1e8' : '#a9b2c2',
    monthTextColor: colorScheme === 'dark' ? Colors.dark.text : Colors.light.text,
    indicatorColor: 'blue',
    textDayFontWeight: '300' as const,
    textMonthFontWeight: 'bold' as const,
    textDayHeaderFontWeight: '300' as const,
    textDayFontSize: 16,
    textMonthFontSize: 16,
    textDayHeaderFontSize: 16,
  };

  return (
    <View style={{ flex: 1 }} className="bg-gray-50 dark:bg-gray-900 pt-10">
      <Text className="text-2xl font-bold text-center text-gray-800 dark:text-white mb-4">
        Mood Calendar
      </Text>
      <Calendar
        markedDates={markedDates}
        markingType={'custom'}
        theme={theme}
        style={{
            borderWidth: 1,
            borderColor: colorScheme === 'dark' ? Colors.dark.tint : Colors.light.tint,
            borderRadius: 8
        }}
      />
      <View className="p-4 mt-4">
        <Text className="text-lg font-semibold text-gray-800 dark:text-white mb-2">Legend:</Text>
        <View className="flex-row flex-wrap">
            {Object.entries(moodColors).map(([mood, {backgroundColor}]) => (
                <View key={mood} className="flex-row items-center mr-4 mb-2">
                    <View style={{width: 20, height: 20, backgroundColor, borderRadius: 4, marginRight: 8}}/>
                    <Text className="capitalize text-gray-700 dark:text-gray-300">{mood}</Text>
                </View>
            ))}
        </View>
      </View>
      <View className="p-4 space-y-2">
        <Button
            title="Load New Prompt"
            onPress={async () => {
                await DEV_setNewPromptFlag();
                alert('New prompt will be loaded on the journal screen.');
            }}
        />
        <Button
            title="Reset Test Account"
            onPress={async () => {
                await resetAllData();
                fetchAndSetEntries();
                alert('Test account has been reset.');
            }}
            color="#EF4444"
        />
      </View>
    </View>
  );
};

export default MoodCalendarScreen; 