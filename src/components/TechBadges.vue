<script lang="ts">
import { defineComponent, type PropType } from 'vue';

export default defineComponent({
    name: 'TechBadges',
    props: {
        technologies: {
            type: Array as PropType<string[]>,
            required: true,
        },
    },
});
</script>

<template>
    <div class="badges">
        <span v-for="tech in technologies" :key="tech" class="badge">{{ tech }}</span>
    </div>
</template>

<style scoped>
.badges {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
}
.badge {
    background: var(--color-surface-muted);
    color: var(--color-text);
    padding: 4px 8px;
    border-radius: 4px;
    font-size: 0.85em;
    border: 1px solid var(--color-text-muted);
}
</style>
