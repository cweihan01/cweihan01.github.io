import { onBeforeUnmount, onMounted, ref, type Ref } from 'vue';

/** Keep in sync with the `@media (max-width: 768px)` rules in component styles. */
const MOBILE_QUERY = '(max-width: 768px)';

/** True while the viewport is phone-sized. Call from a component's `setup()`. */
export function useIsMobile(): Ref<boolean> {
    const mediaQuery = window.matchMedia(MOBILE_QUERY);
    const isMobile = ref(mediaQuery.matches);

    const update = () => {
        isMobile.value = mediaQuery.matches;
    };

    onMounted(() => mediaQuery.addEventListener('change', update));
    onBeforeUnmount(() => mediaQuery.removeEventListener('change', update));

    return isMobile;
}
