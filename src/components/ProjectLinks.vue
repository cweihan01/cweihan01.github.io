<script lang="ts">
import { defineComponent, type PropType } from 'vue';
import type { Project } from '@/types/project';

export default defineComponent({
    name: 'ProjectLinks',
    props: {
        project: {
            type: Object as PropType<Project>,
            required: true,
        },
    },
});
</script>

<template>
    <div class="links">
        <a v-if="project.repoLink" :href="project.repoLink" target="_blank" class="btn">
            <fa-icon icon="fab fa-github" size="lg" class="icon" /> Repo
        </a>
        <a
            v-for="link in project.links"
            :key="link.url"
            :href="link.url"
            target="_blank"
            class="btn"
        >
            <fa-icon
                :icon="link.icon || 'fas fa-arrow-up-right-from-square'"
                size="lg"
                class="icon"
            />
            {{ link.text }}
        </a>
    </div>
</template>

<style scoped>
.links {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
}
.btn {
    padding: 6px 12px;
    border: 1px solid var(--color-text);
    background: transparent;
    color: var(--color-text);
    border-radius: 8px;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    transition: background 0.3s ease, color 0.3s ease;
}
.btn:hover {
    background: var(--color-text);
    color: var(--color-surface);
}
.icon {
    margin-right: 3px;
}
</style>
