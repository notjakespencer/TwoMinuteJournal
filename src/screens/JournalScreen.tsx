import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, SafeAreaView, ActivityIndicator, Alert, InputAccessoryView, Keyboard, Button, Platform, KeyboardAvoidingView, TouchableWithoutFeedback } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useColorScheme } from 'nativewind';
import { getTodaysPrompt, getTodaysPromptAsync, JournalPrompt } from '../utils/prompts';
import { saveJournalEntry, getStreak, getAccountData, AccountData, Mood, areDatesSameDay, getJournalEntries, resetAllData, DEV_checkAndClearNewPromptFlag } from '../utils/storage';
import { useIsFocused } from '@react-navigation/native';

const getXPForLevelUp = (level: number) => 100 * Math.pow(1.5, level - 1);

const moods: { mood: Mood; emoji: string }[] = [
    { mood: 'rad', emoji: '😄' },
    { mood: 'good', emoji: '🙂' },
    { mood: 'meh', emoji: '😐' },
    { mood: 'bad', emoji: '😟' },
    { mood: 'awful', emoji: '😭' },
];

const JournalScreen: React.FC = () => {
  const { colorScheme, setColorScheme } = useColorScheme();
  const [timeLeft, setTimeLeft] = useState<number>(120);
  const [journalEntry, setJournalEntry] = useState<string>('');
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  const [currentPrompt, setCurrentPrompt] = useState<JournalPrompt | null>(null);
  const [isLoadingPrompt, setIsLoadingPrompt] = useState<boolean>(true);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [streak, setStreak] = useState<number>(0);
  const [account, setAccount] = useState<AccountData>({ level: 1, xp: 0 });
  const [selectedMood, setSelectedMood] = useState<Mood | null>(null);
  const [isXpBarVisible, setIsXpBarVisible] = useState<boolean>(false);
  const [isTodayComplete, setIsTodayComplete] = useState<boolean>(false);
  const isFocused = useIsFocused();
  const inputAccessoryViewID = 'doneButton';

  useEffect(() => {
    loadInitialData();
  }, []);

  useEffect(() => {
    const checkForNewPrompt = async () => {
        const shouldLoadNew = await DEV_checkAndClearNewPromptFlag();
        if (shouldLoadNew) {
            console.log('New prompt flag detected, loading new prompt.');
            // Reset the completion state and reload data
            setIsTodayComplete(false);
            setJournalEntry('');
            setTimeLeft(120);
            setIsTimerRunning(false);
            setSelectedMood(null);
            loadTodaysPrompt();
            // Reload streak and account data
            const streakData = await getStreak();
            setStreak(streakData.count);
            const accountData = await getAccountData();
            setAccount(accountData);
        }
    };

    if (isFocused) {
        checkForNewPrompt();
    }
  }, [isFocused]);

  const loadInitialData = async () => {
    const entries = await getJournalEntries();
    const lastEntry = entries.length > 0 ? entries[entries.length - 1] : null;
    const today = new Date().toISOString();

    if (lastEntry && areDatesSameDay(lastEntry.date, today)) {
        setIsTodayComplete(true);
    } else {
        setIsTodayComplete(false);
        await loadTodaysPrompt();
        const streakData = await getStreak();
        setStreak(streakData.count);
    }
    const accountData = await getAccountData();
    setAccount(accountData);
  };

  const loadTodaysPrompt = async () => {
    setIsLoadingPrompt(true);
    try {
      const prompt = await getTodaysPromptAsync();
      setCurrentPrompt(prompt);
    } catch (error) {
      console.error('Error loading prompt:', error);
    } finally {
      setIsLoadingPrompt(false);
    }
  };

  useEffect(() => {
    let timer: any;
    if (isTimerRunning && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsTimerRunning(false);
    }
    return () => clearInterval(timer);
  }, [isTimerRunning, timeLeft]);

  const startTimer = () => {
    setIsTimerRunning(true);
  };

  const handleTextChange = (text: string) => {
    if (!isTimerRunning && text.length > 0 && timeLeft > 0) {
      startTimer();
    }
    setJournalEntry(text);
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const resetJournal = () => {
    setJournalEntry('');
    setTimeLeft(120);
    setIsTimerRunning(false);
    setSelectedMood(null);
    loadInitialData();
  };

  const saveEntry = async () => {
    if (journalEntry.trim().length === 0) {
      Alert.alert("Empty Entry", "You can't save an empty journal entry.");
      return;
    }
    if (!currentPrompt) {
        Alert.alert("Error", "No prompt loaded. Please wait and try again.");
        return;
    }
    if (!selectedMood) {
        Alert.alert("Select a Mood", "Please select a mood before saving.");
        return;
    }

    setIsSaving(true);
    try {
      await saveJournalEntry({ prompt: currentPrompt, text: journalEntry, mood: selectedMood });
      setIsTodayComplete(true);
    } catch (error) {
      Alert.alert('Error', 'Failed to save your journal entry. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const xpForNextLevel = getXPForLevelUp(account.level);
  const xpProgress = (account.xp / xpForNextLevel) * 100;

  const handleReset = () => {
    Alert.alert(
        "Reset All Data",
        "Are you sure you want to clear all of your journal entries, streak, and account progress? This cannot be undone.",
        [
            { text: "Cancel", style: "cancel" },
            {
                text: "Reset",
                style: "destructive",
                onPress: async () => {
                    await resetAllData();
                    
                    // Reset local UI state
                    setTimeLeft(120);
                    setJournalEntry('');
                    setIsTimerRunning(false);
                    setSelectedMood(null);
                    setIsXpBarVisible(false);
                    
                    // This will now correctly set isTodayComplete to false and load fresh data
                    await loadInitialData(); 
                    
                    Alert.alert("Data Reset", "Your test account has been cleared.");
                },
            },
        ]
    );
  };

  if (isTodayComplete) {
    return (
        <SafeAreaView className="flex-1 bg-gray-50 dark:bg-slate-900">
            <View className="flex-1 justify-center items-center p-4">
                <Ionicons name="checkmark-circle-outline" size={128} color={colorScheme === 'dark' ? '#34D399' : '#10B981'} />
                <Text className="text-2xl font-bold text-gray-900 dark:text-slate-50 mt-4">All done for today!</Text>
                <Text className="text-lg text-gray-500 dark:text-slate-400 mt-2">See you tomorrow.</Text>
            </View>
        </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-gray-50 dark:bg-slate-900">
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <View className="flex-1 p-4">
                {/* Header Section */}
                <View className="flex-row justify-between items-center mb-4">
                    <TouchableOpacity onPress={() => setIsXpBarVisible(prev => !prev)} onLongPress={handleReset}>
                        <View className="h-10 w-10 bg-blue-500 dark:bg-blue-400 rounded-full flex items-center justify-center">
                            <Text className="text-white font-bold text-lg">{account.level}</Text>
                        </View>
                    </TouchableOpacity>
                    <View className="flex-row items-center space-x-2">
                        <View className="flex-row items-center bg-orange-100 dark:bg-orange-800 px-3 py-1 rounded-full">
                            <Text className="text-orange-500 dark:text-orange-300 font-bold text-lg">🔥 {streak}</Text>
                        </View>
                        <TouchableOpacity onPress={() => setColorScheme(colorScheme === 'light' ? 'dark' : 'light')} className="p-2">
                            <Ionicons name={colorScheme === 'dark' ? 'sunny' : 'moon'} size={24} color={colorScheme === 'dark' ? '#F8FAFC' : 'black'} />
                        </TouchableOpacity>
                    </View>
                </View>
                {isXpBarVisible && (
                    <View className="mt-2">
                        <View className="w-full bg-gray-200 dark:bg-slate-800 rounded-full h-2.5">
                            <View className="bg-blue-500 dark:bg-blue-400 h-2.5 rounded-full" style={{ width: `${xpProgress}%` }} />
                        </View>
                        <Text className="text-right text-xs text-gray-500 dark:text-slate-400 mt-1">
                            {Math.round(account.xp)} / {Math.round(xpForNextLevel)} XP
                        </Text>
                    </View>
                )}

                {/* Timer Section */}
                <View className="items-center mb-4 mt-2">
                    <Text className="text-4xl font-bold text-gray-900 dark:text-gray-200">
                        {formatTime(timeLeft)}
                    </Text>
                </View>

                {/* Prompt Section */}
                <View className="mb-4">
                    <Text className="text-lg text-gray-500 dark:text-slate-400 text-center">
                    Today's Prompt:
                    </Text>
                    {isLoadingPrompt ? (
                    <View className="mt-2">
                        <ActivityIndicator size="small" color="#4B5563" />
                    </View>
                    ) : (
                    <>
                        <Text className="text-xl font-semibold text-gray-900 dark:text-slate-50 mt-2 text-center">
                        {currentPrompt?.text}
                        </Text>
                        <Text className="text-sm text-gray-500 dark:text-slate-400 mt-1 text-center capitalize">
                        Category: {currentPrompt?.category}
                        </Text>
                    </>
                    )}
                </View>

                {/* Journal Input */}
                <View className="flex-1 my-2">
                    <TextInput
                    className="flex-1 bg-white dark:bg-slate-800 rounded-lg p-4 text-lg leading-6 text-gray-900 dark:text-slate-50 border-2 border-gray-300 dark:border-slate-700"
                    multiline
                    placeholder="Start writing..."
                    placeholderTextColor="#9CA3AF"
                    value={journalEntry}
                    onChangeText={handleTextChange}
                    editable={timeLeft > 0 && !isSaving}
                    textAlignVertical="top"
                    inputAccessoryViewID={inputAccessoryViewID}
                    />
                </View>
                
                {/* Mood Selector */}
                <View className="my-1">
                    <Text className="text-center text-lg font-semibold text-gray-900 dark:text-slate-50 mb-2">How are you feeling?</Text>
                    <View className="flex-row justify-around">
                        {moods.map(({ mood, emoji }) => (
                            <TouchableOpacity
                                key={mood}
                                onPress={() => setSelectedMood(mood)}
                                className={`p-1 rounded-full ${selectedMood === mood ? 'bg-blue-200 dark:bg-blue-400' : 'bg-transparent'}`}
                            >
                                <Text className="text-3xl">{emoji}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

                {/* Save Button */}
                <TouchableOpacity
                    onPress={saveEntry}
                    className={`mt-2 px-6 py-3 rounded-full items-center bg-green-500 dark:bg-green-400`}
                    disabled={isSaving}
                >
                    {isSaving ? (
                    <ActivityIndicator color="#fff" />
                    ) : (
                    <Text className="text-white font-semibold text-lg">Save Entry</Text>
                    )}
                </TouchableOpacity>
            </View>
        </TouchableWithoutFeedback>
        {Platform.OS === 'ios' && (
            <InputAccessoryView nativeID={inputAccessoryViewID}>
                <View className="bg-gray-200 dark:bg-slate-800 p-2 flex-row justify-end">
                    <Button
                        onPress={() => Keyboard.dismiss()}
                        title="Done"
                    />
                </View>
            </InputAccessoryView>
        )}
    </SafeAreaView>
  );
};

export default JournalScreen; 