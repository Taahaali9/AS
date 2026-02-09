
import { useState, useEffect, useCallback } from 'react';
import { UserPlan } from '../types';
import { PLAN_GENERATION_LIMITS, REDEEM_CODES } from '../constants';

const USAGE_KEY = 'alchemy_usage_history';
const PLAN_KEY = 'alchemy_plan';
const FIRST_USE_KEY = 'alchemy_first_use_date';

type UsageHistory = {
  [date: string]: number;
};

const getTodayDateString = () => new Date().toISOString().split('T')[0];

export const useUsage = () => {
  const [plan, setPlanState] = useState<UserPlan>(UserPlan.FREE);
  const [history, setHistory] = useState<UsageHistory>({});
  const [firstUseDate, setFirstUseDate] = useState<string | null>(null);

  useEffect(() => {
    // Load plan from localStorage
    const storedPlan = localStorage.getItem(PLAN_KEY) as UserPlan;
    if (storedPlan && Object.values(UserPlan).includes(storedPlan)) {
      setPlanState(storedPlan);
    }
    
    // Load first use date
    const storedFirstUse = localStorage.getItem(FIRST_USE_KEY);
    if (storedFirstUse) {
      setFirstUseDate(storedFirstUse);
    }

    // Load and prune usage history from localStorage
    try {
      const storedUsage = localStorage.getItem(USAGE_KEY);
      const parsedHistory: UsageHistory = storedUsage ? JSON.parse(storedUsage) : {};
      
      // Prune history to keep only the last 7 days for free users, can be expanded for paid
      const retentionDays = 30; // Keep 30 days of history
      const retentionCutoff = new Date();
      retentionCutoff.setDate(retentionCutoff.getDate() - retentionDays);
      
      const prunedHistory: UsageHistory = {};
      Object.entries(parsedHistory).forEach(([date, count]) => {
        if (new Date(date) >= retentionCutoff) {
          prunedHistory[date] = count;
        }
      });

      setHistory(prunedHistory);
      if(JSON.stringify(parsedHistory) !== JSON.stringify(prunedHistory)) {
        localStorage.setItem(USAGE_KEY, JSON.stringify(prunedHistory));
      }

    } catch (error) {
      console.error("Failed to parse usage history:", error);
      setHistory({});
    }
  }, []);

  const setPlan = (newPlan: UserPlan) => {
    setPlanState(newPlan);
    localStorage.setItem(PLAN_KEY, newPlan);
  };
  
  const saveHistory = (newHistory: UsageHistory) => {
    setHistory(newHistory);
    localStorage.setItem(USAGE_KEY, JSON.stringify(newHistory));
  };

  const recordGeneration = useCallback(() => {
    const today = getTodayDateString();
    
    // Set first use date if it's not set for a free user
    if (!firstUseDate && plan === UserPlan.FREE) {
        setFirstUseDate(today);
        localStorage.setItem(FIRST_USE_KEY, today);
    }

    const newHistory = { ...history };
    newHistory[today] = (newHistory[today] || 0) + 1;
    saveHistory(newHistory);
  }, [history, firstUseDate, plan]);
  
  const getMonthlyCount = useCallback(() => {
    const today = new Date();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();
    
    let count = 0;
    for (const dateStr in history) {
        const entryDate = new Date(dateStr);
        if (entryDate.getMonth() === currentMonth && entryDate.getFullYear() === currentYear) {
            count += history[dateStr];
        }
    }
    return count;
  }, [history]);

  const canGenerate = () => {
    if (plan === UserPlan.PLUS) return true;
    
    if (plan === UserPlan.PRO) {
        const monthlyUsage = getMonthlyCount();
        return monthlyUsage < PLAN_GENERATION_LIMITS[UserPlan.PRO];
    }

    if (plan === UserPlan.FREE) {
        // Check if trial has expired (3 days have passed since first use)
        if (firstUseDate) {
            const daysPassed = (new Date().getTime() - new Date(firstUseDate).getTime()) / (1000 * 60 * 60 * 24);
            if (daysPassed > 3) {
                return false;
            }
        }
        
        // Check daily limit
        const today = getTodayDateString();
        const todayUsage = history[today] || 0;
        return todayUsage < PLAN_GENERATION_LIMITS[UserPlan.FREE];
    }

    return false; // Should not be reached
  };

  const redeemCode = (code: string): boolean => {
    const foundPlan = REDEEM_CODES[code.toUpperCase()];
    if (foundPlan) {
      setPlan(foundPlan);
      return true;
    }
    return false;
  };
  
  const todayCount = history[getTodayDateString()] || 0;
  const monthlyCount = getMonthlyCount();

  return { plan, history, todayCount, monthlyCount, recordGeneration, canGenerate, redeemCode, setPlan };
};