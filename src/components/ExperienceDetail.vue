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
    color: #222;
    line-height: 1.3;
}
.role {
    color: #444;
    margin-top: 4px;
}
.date {
    color: #666;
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
    background: var(--accent-tint, #eeeefd);
    color: var(--accent-text, #3d3db0);
    font-size: 0.85em;
}
.summary {
    margin-top: 18px;
}
.detail p {
    color: #444;
}
.points {
    margin-top: 18px;
    padding-left: 20px;
    color: #353535;
}
.points li + li {
    margin-top: 8px;
}
</style>
