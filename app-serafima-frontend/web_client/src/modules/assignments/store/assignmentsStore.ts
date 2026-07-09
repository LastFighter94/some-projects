// import { defineStore, storeToRefs } from 'pinia';
// import { Ref, ref } from 'vue';
// import { AssignmentItem } from 'src/modules/assignments/types';

// interface IState {
//   currentWindow: Ref<'list' | 'create' | 'item'>;
//   currentAssignment: Ref<AssignmentItem | null>;
// }

// export const useAssignmentsStore = defineStore('assignments', {
//   state: (): IState => ({
//     currentWindow: ref('list'),
//     currentAssignment: ref(null),
//   }),
//   getters: {},
//   actions: {
//     resetState() {
//       this.currentWindow.value = 'list';
//       this.currentAssignment.value = 'list';
//     },
//   },
// });

// export const useRefAssignmentsStore = () => {
//   const store = useAssignmentsStore();
//   store.resetState();
//   storeToRefs(store);
// };

import { defineStore, storeToRefs } from 'pinia';
import { ref } from 'vue';
import { AssignmentItem } from 'src/modules/assignments/types';

export const useAssignmentsStore = defineStore('assignments', () => {
  const currentWindow = ref<'list' | 'create' | 'item'>('list');
  const currentAssignment = ref<AssignmentItem | null>(null);

  // Действия
  function resetState() {
    currentWindow.value = 'list';
    currentAssignment.value = null;
  }

  function openWindow(
    window: 'list' | 'create' | 'item',
    assignment?: AssignmentItem,
  ) {
    currentWindow.value = window;

    if (window === 'item') {
      if (assignment) {
        currentAssignment.value = assignment;
      } else {
        window = 'list';
      }
    }

    if (window !== 'item') {
      currentAssignment.value = null;
    }
  }

  return {
    currentWindow,
    currentAssignment,
    resetState,
    openWindow,
  };
});

export const useRefAssignmentsStore = () => {
  const store = useAssignmentsStore();

  return {
    ...store,
    ...storeToRefs(store),
  };
};
