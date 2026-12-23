<script lang="ts">
import { defineComponent, type PropType } from 'vue';
import LanguageStripe from './LanguageStripe.vue';
import ProjectLinks from './ProjectLinks.vue';
import TechBadges from './TechBadges.vue';
import { useIsMobile } from '@/composables/useIsMobile';
import { formatDate } from '@/utils/formatDate';
import type { Project } from '@/types/project';

export default defineComponent({
    name: 'ProjectCard',
    components: {
        LanguageStripe,
        ProjectLinks,
        TechBadges,
    },
    props: {
        project: {
            type: Object as PropType<Project>,
            required: true,
        },
        index: {
            type: Number,
            required: true,
        },
    },
    setup() {
        return { isMobile: useIsMobile() };
    },
    data() {
        return { visible: false };
    },
    methods: { formatDate },
    mounted() {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    this.visible = true;
                    observer.disconnect();
                }
            },
            { threshold: 0.1 }
        );
        observer.observe(this.$el as Element);
    },
});
</script>

<template>
    <div :class="['card', { 'card-visible': visible }]">
        <div :class="['card-inner', { reverse: index % 2 === 1 }]">
            <!-- Image side: contains image, technologies, languages -->
            <div class="image-container">
                <img
                    v-if="project.image"
                    :src="project.image"
                    alt="Project Image"
                    class="project-image"
                />

                <!-- Tech badges and languages (desktop) -->
                <TechBadges v-if="!isMobile" :technologies="project.technologies" class="spaced" />
                <LanguageStripe
                    v-if="!isMobile && project.languages"
                    :languages="project.languages"
                    class="spaced languages"
                />
            </div>

            <!-- Text side: title, caption, description, last updated, links -->
            <div class="text-container">
                <h3 class="title">{{ project.title }}</h3>
                <p v-if="project.caption" class="caption">{{ project.caption }}</p>

                <p class="description">{{ project.description }}</p>

                <p v-if="project.startDate && project.endDate" class="date">
                    {{ project.startDate }} — {{ project.endDate }}
                </p>
                <p v-else-if="project.pushedAt" class="date">
                    Last updated: {{ formatDate(project.pushedAt) }}
                </p>

                <ProjectLinks :project="project" />

                <!-- Bottom of card on mobile, hidden on desktop -->
                <TechBadges v-if="isMobile" :technologies="project.technologies" class="spaced" />
                <LanguageStripe
                    v-if="isMobile && project.languages"
                    :languages="project.languages"
                    class="spaced languages"
                />
            </div>
        </div>
    </div>
</template>

<style scoped>
.card {
    background: var(--color-surface);
    padding: 25px;
    border-radius: 15px;
    box-shadow: 0px 8px 16px rgba(0, 0, 0, 0.1);
    width: 100%;
    opacity: 0;
    transform: translateY(25px);
    transition: opacity 0.5s ease, transform 0.5s ease, box-shadow 0.5s ease;
}
.card:hover {
    transform: translateY(-5px);
    box-shadow: 0px 12px 24px rgba(0, 0, 0, 0.2);
}
.card-visible {
    opacity: 1;
    transform: translateY(0);
}

.card-inner {
    display: flex;
    align-items: flex-start;
    gap: 30px;
}
.card-inner.reverse {
    flex-direction: row-reverse;
}

.image-container {
    flex: 1 1 40%;
    align-self: center;
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
}
.project-image {
    width: 100%;
    height: auto;
    object-fit: cover;
    border-radius: 8px;
    max-height: 220px;
}

.spaced {
    margin-top: 12px;
}
/* A full-width bar with the legend under it, to suit the larger card */
.languages {
    width: 100%;
    justify-content: center;
}
.languages :deep(.bar) {
    width: 60%;
    /* Side margins fill the line, keeping the legend below */
    margin: 0 20%;
    height: 8px;
}

.text-container {
    flex: 1 1 60%;
}
.title {
    font-size: 1.7em;
    margin-bottom: 8px;
    color: var(--color-text);
}
.caption {
    font-size: 1.1em;
    color: var(--color-text);
    margin-bottom: 12px;
}
.description {
    font-size: 1em;
    color: var(--color-text-secondary);
    margin-bottom: 15px;
}
.date {
    font-style: italic;
    color: var(--color-text-secondary);
    margin-bottom: 15px;
}

@media (max-width: 768px) {
    /* Restrict image height smaller on mobile */
    .image-container {
        align-items: center;
        justify-content: center;
        display: flex;
        width: 100%;
    }
    .project-image {
        max-height: 200px;
        max-width: 100%;
        margin: auto;
        object-fit: contain;
    }

    /* Single-column on mobile */
    .card-inner {
        flex-direction: column !important;
    }
    .text-container {
        flex: 1 1 100%;
    }
}
</style>
