import AsyncStorage from '@react-native-async-storage/async-storage';
import { JournalPrompt } from './prompts';

export type Mood = 'rad' | 'good' | 'meh' | 'bad' | 'awful';

export interface JournalEntry {
  id: string;
  prompt: JournalPrompt;
  text: string;
  date: string;
  mood: Mood;
}

export interface AccountData {
  level: number;
  xp: number;
}

interface StreakData {
  count: number;
  lastEntryDate: string;
}

const ENTRIES_STORAGE_KEY = 'journal_entries';
const STREAK_STORAGE_KEY = 'journal_streak';
const ACCOUNT_STORAGE_KEY = 'journal_account';
const TODAYS_PROMPT_INDEX_KEY = 'todays_prompt_index';
const TODAYS_PROMPT_DATE_KEY = 'todays_prompt_date';

const XP_PER_ENTRY = 15;
const STREAK_BONUS_MULTIPLIER = 1.05; // 5% compounding bonus
const WEEKLY_STREAK_BONUS_XP = 50;
const getXPForLevelUp = (level: number) => 100 * Math.pow(1.5, level - 1);

// Helper to check if two dates are on consecutive days
const areDatesConsecutive = (dateStr1: string, dateStr2: string) => {
  const date1 = new Date(dateStr1);
  const date2 = new Date(dateStr2);
  date1.setHours(0, 0, 0, 0);
  date2.setHours(0, 0, 0, 0);
  const diffTime = date2.getTime() - date1.getTime();
  const diffDays = diffTime / (1000 * 60 * 60 * 24);
  return diffDays === 1;
};

// Helper to check if two dates are the same day
export const areDatesSameDay = (dateStr1: string, dateStr2: string) => {
    const date1 = new Date(dateStr1);
    const date2 = new Date(dateStr2);
    return date1.getFullYear() === date2.getFullYear() &&
           date1.getMonth() === date2.getMonth() &&
           date1.getDate() === date2.getDate();
};

export const saveJournalEntry = async (entry: Omit<JournalEntry, 'id' | 'date'>): Promise<void> => {
  try {
    const today = new Date();
    const todayStr = today.toISOString();

    const entries = await getJournalEntries();
    const lastEntry = entries.length > 0 ? entries[entries.length - 1] : null;

    // Check if an entry has already been made today to prevent XP farming
    if (lastEntry && areDatesSameDay(lastEntry.date, todayStr)) {
        console.log("An entry has already been saved today. No XP awarded.");
    } else {
        const streakData = await getStreak();
        await updateAccountData(streakData.count);
    }

    // Save the journal entry
    const newEntry: JournalEntry = {
      ...entry,
      id: todayStr,
      date: todayStr,
    };
    const updatedEntries = [...entries, newEntry];
    await AsyncStorage.setItem(ENTRIES_STORAGE_KEY, JSON.stringify(updatedEntries));

    // Update the streak
    await updateStreak(todayStr);

  } catch (e) {
    console.error('Failed to save the journal entry.', e);
    throw e; // Re-throw error to be handled by the caller
  }
};

export const getJournalEntries = async (): Promise<JournalEntry[]> => {
  try {
    const jsonValue = await AsyncStorage.getItem(ENTRIES_STORAGE_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (e) {
    console.error('Failed to fetch the journal entries.', e);
    return [];
  }
};

export const getStreak = async (): Promise<StreakData> => {
  try {
    const streakDataJson = await AsyncStorage.getItem(STREAK_STORAGE_KEY);
    const streakData: StreakData = streakDataJson ? JSON.parse(streakDataJson) : { count: 0, lastEntryDate: '' };

    // If there's a last entry, check if the streak is broken
    if (streakData.lastEntryDate) {
      const today = new Date().toISOString();
      if (!areDatesConsecutive(streakData.lastEntryDate, today) && !areDatesSameDay(streakData.lastEntryDate, today)) {
        return { count: 0, lastEntryDate: '' }; // Streak is broken
      }
    }
    
    return streakData;
  } catch (e) {
    console.error('Failed to get streak data.', e);
    return { count: 0, lastEntryDate: '' };
  }
}

const updateStreak = async (currentDateStr: string): Promise<void> => {
  const streakData = await getStreak();
  let newCount = streakData.count;

  if (streakData.lastEntryDate) {
    if (areDatesConsecutive(streakData.lastEntryDate, currentDateStr)) {
      newCount += 1; // Continue streak
    } else if (!areDatesSameDay(streakData.lastEntryDate, currentDateStr)) {
      newCount = 1; // Streak broken, start new one
    }
    // If it's the same day, do nothing to the count
  } else {
    newCount = 1; // First entry ever
  }

  const newStreakData: StreakData = {
    count: newCount,
    lastEntryDate: currentDateStr,
  };

  await AsyncStorage.setItem(STREAK_STORAGE_KEY, JSON.stringify(newStreakData));
}

export const getAccountData = async (): Promise<AccountData> => {
  try {
    const accountDataJson = await AsyncStorage.getItem(ACCOUNT_STORAGE_KEY);
    return accountDataJson ? JSON.parse(accountDataJson) : { level: 1, xp: 0 };
  } catch (e) {
    console.error('Failed to get account data.', e);
    return { level: 1, xp: 0 };
  }
};

const updateAccountData = async (streak: number): Promise<AccountData> => {
    const accountData = await getAccountData();
    let { level, xp } = accountData;

    let totalXpGained = Math.round(XP_PER_ENTRY * Math.pow(STREAK_BONUS_MULTIPLIER, streak));

    // Check for weekly streak bonus
    if (streak > 0 && streak % 7 === 0) {
        console.log(`Awarding weekly streak bonus of ${WEEKLY_STREAK_BONUS_XP} XP!`);
        totalXpGained += WEEKLY_STREAK_BONUS_XP;
    }

    console.log(`Awarding ${totalXpGained} total XP (Base: ${XP_PER_ENTRY}, Streak: ${streak} days).`);

    xp += totalXpGained;

    let xpNeededForNextLevel = getXPForLevelUp(level);
    while (xp >= xpNeededForNextLevel) {
        level += 1;
        xp -= xpNeededForNextLevel;
        xpNeededForNextLevel = getXPForLevelUp(level);
    }

    const newAccountData: AccountData = { level, xp };
    await AsyncStorage.setItem(ACCOUNT_STORAGE_KEY, JSON.stringify(newAccountData));
    return newAccountData;
};

export const resetAllData = async (): Promise<void> => {
  try {
    await AsyncStorage.multiRemove([ENTRIES_STORAGE_KEY, STREAK_STORAGE_KEY, ACCOUNT_STORAGE_KEY]);
    console.log('All app data has been reset.');
  } catch (e) {
    console.error('Failed to reset app data.', e);
  }
};

export const DEV_setNewPromptFlag = async (): Promise<void> => {
    try {
        await AsyncStorage.setItem('dev_new_prompt_flag', 'true');
        console.log('Developer flag set to load a new prompt.');
    } catch (e) {
        console.error('Failed to set new prompt flag.', e);
    }
};

export const DEV_checkAndClearNewPromptFlag = async (): Promise<boolean> => {
    try {
        const flag = await AsyncStorage.getItem('dev_new_prompt_flag');
        if (flag === 'true') {
            await AsyncStorage.removeItem('dev_new_prompt_flag');
            
            // Also remove today's journal entry so user can write a new one with the new prompt
            const entries = await getJournalEntries();
            const today = new Date().toISOString();
            const filteredEntries = entries.filter(entry => !areDatesSameDay(entry.date, today));
            await AsyncStorage.setItem(ENTRIES_STORAGE_KEY, JSON.stringify(filteredEntries));
            
            // Set a new random prompt index for today
            const newPromptIndex = Math.floor(Math.random() * 365); // Assuming 365 prompts
            await AsyncStorage.setItem(TODAYS_PROMPT_INDEX_KEY, newPromptIndex.toString());
            await AsyncStorage.setItem(TODAYS_PROMPT_DATE_KEY, today);
            
            console.log('New prompt loaded and today\'s entry cleared.');
            return true;
        }
        return false;
    } catch (e) {
        console.error('Failed to check/clear new prompt flag.', e);
        return false;
    }
}

export const getTodaysPromptIndex = async (): Promise<number | null> => {
    try {
        const storedDate = await AsyncStorage.getItem(TODAYS_PROMPT_DATE_KEY);
        const today = new Date().toISOString();
        
        // If no stored date or it's not today, return null to use default
        if (!storedDate || !areDatesSameDay(storedDate, today)) {
            return null;
        }
        
        const indexStr = await AsyncStorage.getItem(TODAYS_PROMPT_INDEX_KEY);
        return indexStr ? parseInt(indexStr, 10) : null;
    } catch (e) {
        console.error('Failed to get today\'s prompt index.', e);
        return null;
    }
}; 