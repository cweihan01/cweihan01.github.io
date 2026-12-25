<script lang="ts">
import { defineComponent } from 'vue';

/** Rounded square frame shared by the hero portrait and the About gallery. Size it from the parent. */
export default defineComponent({
    name: 'PhotoFrame',
});
</script>

<template>
    <div class="photo-frame">
        <slot />
    </div>
</template>

<style scoped>
.photo-frame {
    position: relative;
    flex-shrink: 0;
    aspect-ratio: 1;
    border-radius: 24px;
    border: 6px solid var(--color-surface);
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.12);
    overflow: hidden;
}

.photo-frame > :slotted(img) {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
}
</style>
