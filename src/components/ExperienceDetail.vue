<script lang="ts">
import { defineComponent, type PropType } from 'vue';
import type { Experience } from '@/types/experience';

export default defineComponent({
    name: 'ExperienceDetail',
    props: {
        experience: {
            type: Object as PropType<Experience>,
            required: true,
        },
    },
});
</script>

<template>
    <div class="detail">
        <header class="heading">
            <h3 class="company">{{ experience.company }}</h3>
            <p class="role">{{ experience.title }} · {{ experience.location }}</p>
            <p class="date">{{ experience.startDate }} — {{ experience.endDate }}</p>
        </header>

        <ul v-if="experience.technologies?.length" class="techs">
            <li v-for="tech in experience.technologies" :key="tech">{{ tech }}</li>
        </ul>

        <p v-if="experience.description" class="summary">{{ experience.description }}</p>

        <ul class="points">
            <li v-for="point in experience.points" :key="point">{{ point }}</li>
        </ul>
    </div>
</template>

<style scoped>
.company {
    font-size: 1.6em;
    font-weight: bold;
    color: var(--color-text);
    line-height: 1.3;
}
.role {
    color: var(--color-text-secondary);
    margin-top: 4px;
}
.date {
    color: var(--color-text-muted);
    font-size: 0.95em;
}
.techs {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    list-style: none;
    padding: 0;
    margin-top: 14px;
}
.techs li {
    padding: 3px 10px;
    border-radius: 999px;
    background: var(--accent-tint, var(--color-primary-tint));
    color: var(--accent-text, var(--color-primary));
    font-size: 0.85em;
}
.summary {
    margin-top: 18px;
}
.detail p {
    color: var(--color-text-secondary);
}
.points {
    margin-top: 18px;
    padding-left: 20px;
    color: var(--color-text);
}
.points li + li {
    margin-top: 8px;
}
</style>
