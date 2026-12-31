/** The Single Ease Question, as MeasuringU words it today. Change it and the 5.5 average no longer compares. */
export const EASE_QUESTION = 'How easy or difficult was it to complete this task?';

const ENDS = { 1: 'very difficult', 7: 'very easy' };
export const EASE = [1, 2, 3, 4, 5, 6, 7].map((value) => ({ value, label: String(value), srLabel: ENDS[value] ? `${value}, ${ENDS[value]}` : String(value) }));
