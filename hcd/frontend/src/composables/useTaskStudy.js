import { computed, ref, watch } from 'vue';
import { summarizeTask, worstFirst } from '../utils/studyMath.js';
import { useLocalStorage } from './useLocalStorage.js';

const KEY = 'task-success-study';
const range = (count) => Array.from({ length: count }, (_, index) => index + 1);

export const DONE = [
  { value: 'yes', label: 'Yes' },
  { value: 'help', label: 'With help' },
  { value: 'no', label: 'No' },
];

const emptyStudy = () => ({ people: range(5), tasks: [{ id: 1, name: '', answers: {} }] });

/** Nine people and three tasks, made up. Each pair is [done, ease]. */
const EXAMPLE = [
  ['Renew a permit', 'y6 y5 y7 y6 y6 y7 h4 y5 y6'],
  ['Update your address', 'n2 y5 h3 n1 y6 n2 y4 n3 h3'],
  ['Find a past receipt', 'y6 y5 n3 y6 h4 y7 y5 y6 n2'],
];
const exampleStudy = () => ({
  people: range(9),
  tasks: EXAMPLE.map(([name, answers], index) => ({
    id: index + 1,
    name,
    answers: Object.fromEntries(answers.split(' ').map(([done, ease], person) => [person + 1, { done: { y: 'yes', h: 'help', n: 'no' }[done], ease: Number(ease) }])),
  })),
});

const isStudy = (saved) =>
  Array.isArray(saved?.people) && saved.people.every(Number.isInteger) && Array.isArray(saved.tasks) && saved.tasks.length > 0 && saved.tasks.every((task) => task && typeof task.name === 'string' && task.answers && typeof task.answers === 'object');

/**
 * A usability study being recorded: the people (numbers, never names), the
 * tasks, and how each person got on. It's kept in this browser, so closing the
 * tab in the middle of a day of testing loses nothing.
 */
export function useTaskStudy() {
  const store = useLocalStorage(KEY);
  const saved = store.get();
  const study = ref(isStudy(saved) ? saved : emptyStudy());
  const taskId = ref(study.value.tasks[0].id);
  watch(study, (value) => store.set(value), { deep: true });

  const task = computed(() => study.value.tasks.find(({ id }) => id === taskId.value) ?? study.value.tasks[0]);
  /** A task without a name still needs one on the page */
  const nameOf = (item) => item.name.trim() || `Task ${study.value.tasks.indexOf(item) + 1}`;
  const answerOf = (item, person) => item.answers[person] ?? { done: null, ease: null };
  const isAnswered = (item, person) => Boolean(answerOf(item, person).done && answerOf(item, person).ease);
  const next = (numbers) => Math.max(0, ...numbers) + 1;

  const setAnswer = (person, change) => {
    task.value.answers[person] = { ...answerOf(task.value, person), ...change };
  };
  const clearAnswer = (person) => {
    delete task.value.answers[person];
  };
  const addPerson = () => study.value.people.push(next(study.value.people));
  const removePerson = (person) => {
    study.value.people = study.value.people.filter((number) => number !== person);
    study.value.tasks.forEach(({ answers }) => delete answers[person]);
  };
  const addTask = () => {
    const id = next(study.value.tasks.map((item) => item.id));
    study.value.tasks.push({ id, name: '', answers: {} });
    taskId.value = id;
  };
  const removeTask = () => {
    study.value.tasks = study.value.tasks.filter(({ id }) => id !== task.value.id);
    taskId.value = study.value.tasks[0].id;
  };
  const replace = (value) => {
    study.value = value;
    taskId.value = value.tasks[0].id;
  };

  const hasAnswers = computed(() => study.value.tasks.some(({ answers }) => Object.values(answers).some(({ done, ease }) => done || ease)));
  const results = computed(() => worstFirst(study.value.tasks.map((item) => summarizeTask(nameOf(item), study.value.people.map((person) => answerOf(item, person))))));
  /** One row for each person and task, for a CSV file */
  const rows = computed(() =>
    study.value.tasks.flatMap((item) =>
      study.value.people
        .map((person) => ({ person, ...answerOf(item, person) }))
        .filter(({ done, ease }) => done || ease)
        .map(({ person, done, ease }) => ({ Task: nameOf(item), Person: person, Finished: DONE.find(({ value }) => value === done)?.label ?? '', 'Ease (1 to 7)': ease ?? '' })),
    ),
  );

  return {
    study,
    task,
    taskId,
    results,
    rows,
    hasAnswers,
    nameOf,
    answerOf,
    isAnswered,
    setAnswer,
    clearAnswer,
    addPerson,
    removePerson,
    addTask,
    removeTask,
    startOver: () => replace(emptyStudy()),
    loadExample: () => replace(exampleStudy()),
  };
}
