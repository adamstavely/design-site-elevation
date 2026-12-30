<template>
  <div class="grid items-start gap-6 lg:grid-cols-4">
    <UiPanel title="Tasks" flush>
      <ul ref="taskList" class="grid gap-1 p-2">
        <li v-for="item in study.tasks" :key="item.id">
          <button type="button" class="task" :class="{ 'task-on': item.id === task.id }" :aria-current="item.id === task.id ? 'true' : undefined" @click="taskId = item.id">
            <span class="block text-base font-medium text-ink-strong break-words">{{ nameOf(item) }}</span>
            <span class="block text-xs text-ink-secondary">{{ study.people.filter((person) => isAnswered(item, person)).length }} of {{ study.people.length }} recorded</span>
          </button>
        </li>
      </ul>
      <template #footer><UiButton icon="plus" @click="newTask">Add a task</UiButton></template>
    </UiPanel>

    <UiPanel class="min-w-0 lg:col-span-3" flush>
      <div class="flex flex-wrap items-end gap-3 p-5 border-b border-line">
        <UiInput ref="nameField" v-model="task.name" class="flex-1" width="grow" label="What did you ask people to do?" :placeholder="'For example, “Renew a permit”'" />
        <UiButton v-if="study.tasks.length > 1" variant="ghost" icon="trash-2" @click="deleteTask">Delete task</UiButton>
      </div>
      <UiTable :caption="`${nameOf(task)}: how each person got on`">
        <thead>
          <tr>
            <th scope="col">Person</th>
            <th scope="col">Did they finish?</th>
            <th scope="col">How easy was it? <span class="font-normal">1 very difficult, 7 very easy</span></th>
            <th scope="col"><span class="sr-only">Actions</span></th>
          </tr>
        </thead>
        <tbody ref="personRows">
          <tr v-for="(person, index) in study.people" :key="person">
            <th scope="row"><span class="whitespace-nowrap">Person {{ person }}</span></th>
            <td><UiSegmented class="answers" :model-value="answerOf(task, person).done" :options="DONE" :aria-label="`Person ${person}: did they finish?`" @update:model-value="setAnswer(person, { done: $event })" /></td>
            <td><UiSegmented class="answers" :model-value="answerOf(task, person).ease" :options="EASE" :aria-label="`Person ${person}: how easy was it?`" @update:model-value="setAnswer(person, { ease: $event })" /></td>
            <td class="text-right">
              <UiButton v-if="task.answers[person]" icon-only size="sm" variant="ghost" icon="rotate-ccw" :label="`Clear person ${person}’s answers`" @click="clear(person)" />
              <UiButton v-else-if="canRemove(person)" icon-only size="sm" variant="ghost" icon="trash-2" data-focus-after-remove :label="`Remove person ${person}`" @click="remove(person, index)" />
            </td>
          </tr>
        </tbody>
      </UiTable>
      <div class="grid gap-3 p-5 border-t border-line">
        <div class="flex flex-wrap gap-2">
          <UiButton icon="plus" @click="addPerson">Add a person</UiButton>
          <UiButton v-if="nextPerson" icon="presentation" @click="asking = nextPerson">Show the question to person {{ nextPerson }}</UiButton>
          <UiButton class="ml-auto" variant="primary" trailing-icon="arrow-right" :disabled="!hasAnswers" @click="$emit('results')">See results</UiButton>
        </div>
        <p class="text-sm text-ink-muted">Ask about ease right after the task, before you talk about it. “With help” doesn’t count as finished.</p>
      </div>
      <template #footer>
        <span class="flex items-center gap-2 text-sm"><AppIcon name="lock" class="shrink-0 text-base" />Saved in this browser only. Don’t use people’s names.</span>
        <span class="flex flex-wrap gap-2">
          <UiButton variant="ghost" icon="file-text" @click="$emit('example')">Load an example</UiButton>
          <UiButton v-if="hasAnswers" variant="ghost" icon="rotate-ccw" @click="$emit('clear')">Start over</UiButton>
        </span>
      </template>
    </UiPanel>

    <EaseQuestion :open="Boolean(asking)" @update:open="asking = null" @answer="setAnswer(asking, { ease: $event })" />
  </div>
</template>

<script setup>
import { computed, ref } from 'vue';
import { AppIcon, UiButton, UiInput, UiPanel, UiSegmented, UiTable } from '../ui';
import { confirmDialog } from '../../composables/useConfirm.js';
import { DONE } from '../../composables/useTaskStudy.js';
import { focusAfterRemoval, focusSoon } from '../../utils/focusAfterRemoval.js';
import EaseQuestion from './EaseQuestion.vue';
import { EASE } from './ease.js';

/** Where the person running the test writes down how each task went. `session` is what useTaskStudy() returns. */
const props = defineProps({
  session: { type: Object, required: true },
});
defineEmits(['results', 'example', 'clear']);

const { study, task, taskId, hasAnswers, nameOf, answerOf, isAnswered, setAnswer, clearAnswer, addPerson, removePerson, addTask, removeTask } = props.session;

const nameField = ref(null);
const taskList = ref(null);
const personRows = ref(null);

/** The person looking at the question, if anyone is */
const asking = ref(null);
/** Whoever has yet to rate this task */
const nextPerson = computed(() => study.value.people.find((person) => !answerOf(task.value, person).ease));

const newTask = () => {
  addTask();
  nameField.value?.focus();
};
const deleteTask = async () => {
  const answered = Object.keys(task.value.answers).length > 0;
  if (answered && !(await confirmDialog({ title: `Delete “${nameOf(task.value)}”?`, message: 'This deletes the task and everyone’s answers to it. You can’t undo it.', confirmLabel: 'Delete task', danger: true }))) return;
  removeTask();
  focusSoon(taskList.value?.querySelector('button'));
};

/** Only someone with no answers to any task */
const canRemove = (person) => study.value.people.length > 1 && study.value.tasks.every(({ answers }) => !answers[person]);
const clear = (person) => {
  clearAnswer(person);
  const row = study.value.people.indexOf(person);
  focusSoon(personRows.value?.rows[row]?.querySelector('[role="radio"]'));
};
const remove = (person, index) => {
  removePerson(person);
  focusAfterRemoval(personRows.value, index);
};
</script>

<style scoped>
.task {
  @apply w-full px-3 py-2.5 rounded-control text-left hover:bg-fill-hover;
  @apply focus-visible:outline focus-visible:outline-2 outline-focus;
}
.task-on {
  @apply bg-fill-selected hover:bg-fill-selected;
}
/* One line for each person; a narrow screen scrolls the table instead */
.answers :deep(.ui-segmented) {
  @apply flex-nowrap max-w-none;
}
.answers :deep(.ui-segment) {
  @apply whitespace-nowrap px-2 md:px-2.5;
}
</style>
