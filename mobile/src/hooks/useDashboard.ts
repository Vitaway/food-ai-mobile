import { useEffect, useMemo, useState } from 'react';

import type { MealTimelineItem } from '@/components/home/MealTimeline';
import { isApiConfigured } from '@/constants/api';
import {
  countsTowardDailyTotals,
  isMealConfirmed,
  isMealEstimate,
  isMealReadable,
} from '@/constants/mealStatus';
import { useAuth } from '@/context/AuthContext';
import { useI18n } from '@/context/LocaleContext';
import { useMeals } from '@/context/MealsContext';
import { useProfile } from '@/context/ProfileContext';
import { fetchConsumerDashboard } from '@/services/remote/consumerApi';
import { services } from '@/services';
import type { DailyDashboard, MealSubmission } from '@/types';
import { formatTime, todayKey, toLocalDateKey } from '@/utils/dates';
import { dateLocaleTag } from '@/i18n/locales';
import { mealTypeLabelFromT } from '@/utils/i18nLabels';
import { mealDisplaySubtitle, mealDisplayTitle } from '@/utils/mealDisplay';

function isSameDay(iso: string, dateKey: string) {
  return iso.slice(0, 10) === dateKey;
}

function computeStreak(meals: MealSubmission[]) {
  const daysWithMeals = new Set(
    meals
      .filter((meal) => countsTowardDailyTotals(meal.status))
      .map((meal) => meal.submittedAt.slice(0, 10)),
  );

  let streak = 0;
  const cursor = new Date();
  cursor.setHours(12, 0, 0, 0);

  while (daysWithMeals.has(toLocalDateKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  return streak;
}

function mealRevisionKey(meals: MealSubmission[]) {
  return meals
    .map((meal) => `${meal.id}:${meal.status}:${meal.totalNutrition?.caloriesKcal ?? 0}`)
    .join('|');
}

function mealKcal(meal: MealSubmission) {
  return meal.totalNutrition?.caloriesKcal ?? 0;
}

export function useDashboard(selectedDate = todayKey()) {
  const { t, locale } = useI18n();
  const { profile } = useProfile();
  const { isAuthenticated } = useAuth();
  const { meals, dailyLog } = useMeals();
  const dateTag = dateLocaleTag(locale);
  const [selectedLogWaterMl, setSelectedLogWaterMl] = useState(0);
  const [remoteDashboard, setRemoteDashboard] = useState<Awaited<ReturnType<typeof fetchConsumerDashboard>> | null>(
    null,
  );

  const mealsKey = useMemo(() => mealRevisionKey(meals), [meals]);

  // Remote dashboard for health score / server extras; refresh when meals or water change.
  useEffect(() => {
    if (!isApiConfigured() || !isAuthenticated) {
      setRemoteDashboard(null);
      return;
    }
    let active = true;
    void fetchConsumerDashboard(selectedDate)
      .then((data) => {
        if (active) setRemoteDashboard(data);
      })
      .catch(() => {
        if (active) setRemoteDashboard(null);
      });
    return () => {
      active = false;
    };
  }, [isAuthenticated, selectedDate, mealsKey, dailyLog.waterMl, dailyLog.date]);

  useEffect(() => {
    if (selectedDate === dailyLog.date) {
      setSelectedLogWaterMl(dailyLog.waterMl);
      return;
    }

    let cancelled = false;
    void services.mealsRepository.getDailyLog(selectedDate).then((log) => {
      if (cancelled) return;
      setSelectedLogWaterMl(log.waterMl);
    });

    return () => {
      cancelled = true;
    };
  }, [selectedDate, dailyLog.date, dailyLog.waterMl]);

  // Prefer local water so logging updates home immediately (remote can lag).
  const waterMl =
    selectedDate === dailyLog.date
      ? dailyLog.waterMl
      : remoteDashboard?.date === selectedDate
        ? remoteDashboard.waterMl
        : selectedLogWaterMl;

  return useMemo(() => {
    const targets = profile?.macroTargets ?? {
      calories: 0,
      proteinG: 0,
      carbsG: 0,
      fatG: 0,
      fiberG: 0,
    };

    const dayMealsAll = meals
      .filter((meal) => isSameDay(meal.submittedAt, selectedDate))
      .sort((a, b) => b.submittedAt.localeCompare(a.submittedAt));
    const dayMeals = dayMealsAll.filter((meal) => countsTowardDailyTotals(meal.status));

    const macrosConsumed = dayMeals.reduce(
      (acc, meal) => ({
        proteinG: acc.proteinG + (meal.totalNutrition?.proteinG ?? 0),
        carbsG: acc.carbsG + (meal.totalNutrition?.carbsG ?? 0),
        fatG: acc.fatG + (meal.totalNutrition?.fatG ?? 0),
        fiberG: acc.fiberG + (meal.totalNutrition?.fiberG ?? 0),
      }),
      { proteinG: 0, carbsG: 0, fatG: 0, fiberG: 0 },
    );

    const caloriesConfirmed = dayMeals
      .filter((meal) => isMealConfirmed(meal.status))
      .reduce((sum, meal) => sum + mealKcal(meal), 0);
    // Under-review meals are shown (tagged) but never added to the totals (M2).
    const caloriesEstimate = dayMealsAll
      .filter((meal) => isMealEstimate(meal.status))
      .reduce((sum, meal) => sum + mealKcal(meal), 0);
    const caloriesConsumed = caloriesConfirmed;

    const useRemoteExtras = remoteDashboard?.date === selectedDate;

    const dashboard: DailyDashboard = {
      date: selectedDate,
      caloriesConsumed: Math.round(caloriesConsumed),
      caloriesConfirmed: Math.round(caloriesConfirmed),
      caloriesEstimate: Math.round(caloriesEstimate),
      calorieTarget: useRemoteExtras ? remoteDashboard.calorieTarget : targets.calories,
      macros: targets,
      macrosConsumed: {
        proteinG: Math.round(macrosConsumed.proteinG),
        carbsG: Math.round(macrosConsumed.carbsG),
        fatG: Math.round(macrosConsumed.fatG),
        fiberG: Math.round(macrosConsumed.fiberG),
      },
      waterMl,
      waterTargetMl: useRemoteExtras
        ? remoteDashboard.waterTargetMl
        : (profile?.waterTargetMl ?? 0),
      healthScore: useRemoteExtras ? remoteDashboard.healthScore : 0,
      healthScoreBreakdown: useRemoteExtras ? remoteDashboard.healthScoreBreakdown : undefined,
      streakDays: useRemoteExtras ? remoteDashboard.streakDays : computeStreak(meals),
      lastMeal: dayMealsAll[0],
    };

    const timeline: MealTimelineItem[] = dayMealsAll.map((logged) => {
      const readable = isMealReadable(logged.status);
      const estimate = isMealEstimate(logged.status);
      const kcal = mealKcal(logged);

      return {
        id: logged.id,
        mealTypeId: logged.mealType,
        label: mealDisplayTitle(logged, t),
        subtitle: mealDisplaySubtitle(logged, t) ?? mealTypeLabelFromT(t, logged.mealType),
        time: formatTime(logged.submittedAt, dateTag),
        items: readable ? logged.items?.map((item) => item.label) : undefined,
        logged: true,
        calories: kcal > 0 ? Math.round(kcal) : undefined,
        status: logged.status,
        pending: estimate,
        estimate,
      };
    });

    return {
      dashboard,
      timeline,
      mealCount: dayMealsAll.length,
      displayName: profile?.displayName ?? t.home.fallbackName,
    };
  }, [dateTag, meals, profile, remoteDashboard, selectedDate, t, waterMl]);
}
