import { nextTick, onMounted, watch } from 'vue';
import { useRoute } from 'vue-router';

/**
 * Calls `open(id)` when the address names one of `ids`: on arrival
 * (/data-viz/dashboard-patterns#structure) and when a link on the page changes
 * it. Then it scrolls to that part and moves the keyboard to `focus(id)`.
 */
export function useGuideHash(ids, open, focus) {
  const route = useRoute();
  const go = async () => {
    const id = route?.hash?.slice(1);
    if (!ids.includes(id)) return;
    open(id);
    await nextTick();
    const element = focus(id);
    element?.focus({ preventScroll: true });
    element?.scrollIntoView?.({ block: 'center' });
  };
  onMounted(go);
  watch(() => route?.hash, go, { flush: 'post' });
}
