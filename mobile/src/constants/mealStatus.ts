import type { MealSubmissionStatus } from '@/types';

/** Local stub pipeline only; production submits go straight to in_review. */
export const PIPELINE_STEPS: MealSubmissionStatus[] = ['pending', 'analyzing', 'in_review'];

/** Delay after entering each step (ms). */
export const PIPELINE_STEP_DELAYS_MS: Record<MealSubmissionStatus, number> = {
  pending: 600,
  analyzing: 1400,
  in_review: 1800,
  approved: 0,
  rejected: 0,
};

export const MEAL_STATUS_LABELS: Record<MealSubmissionStatus, string> = {
  pending: 'Under review',
  analyzing: 'Under review',
  in_review: 'Under review',
  approved: 'Verified',
  rejected: 'Rejected',
};

export const MEAL_STATUS_MESSAGES: Record<MealSubmissionStatus, string> = {
  pending: 'AI estimate. Not counted in your totals until a coach verifies it.',
  analyzing: 'AI estimate. Not counted in your totals until a coach verifies it.',
  in_review: 'AI estimate. Not counted in your totals until a coach verifies it.',
  approved: 'Verified by your coach. Counted in your totals.',
  rejected: 'We could not verify this meal. Try logging again.',
};

export function isPipelineActive(status: MealSubmissionStatus) {
  return status === 'pending' || status === 'analyzing';
}

export function isAwaitingCoachReview(status: MealSubmissionStatus) {
  return status === 'in_review' || status === 'pending' || status === 'analyzing';
}

/** Grace has confirmed the meal. */
export function isMealConfirmed(status: MealSubmissionStatus) {
  return status === 'approved';
}

/** Still an estimate awaiting Grace (or mid-pipeline). */
export function isMealEstimate(status: MealSubmissionStatus) {
  return status === 'pending' || status === 'analyzing' || status === 'in_review';
}

/** M2: only coach-approved (Verified) meals count toward daily totals, macro rings, streaks and reports. */
export function countsTowardDailyTotals(status: MealSubmissionStatus) {
  return status === 'approved';
}

export function isMealReadable(status: MealSubmissionStatus) {
  return status === 'approved' || isMealEstimate(status);
}
