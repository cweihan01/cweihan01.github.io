<script lang="ts">
import { defineComponent, type PropType } from 'vue';
import LanguageStripe from './LanguageStripe.vue';
import ProjectLinks from './ProjectLinks.vue';
import { formatDate } from '@/utils/formatDate';
import type { Project } from '@/types/project';

/** A non-featured project: smaller and plainer than `ProjectCard`. */
export default defineComponent({
    name: 'ProjectRow',
    components: {
        LanguageStripe,
        ProjectLinks,
    },
    props: {
        project: {
            type: Object as PropType<Project>,
            required: true,
        },
    },
    data(): {
        expanded: boolean;
        /** Whether the description is cut off, which depends on the row's width. */
        isClamped: boolean;
        resizeObserver: ResizeObserver | null;
    } {
        return {
            expanded: false,
            isClamped: false,
            resizeObserver: null,
        };
    },
    mounted() {
        const description = this.$refs.description as HTMLElement;
        this.resizeObserver = new ResizeObserver(() => {
            // While expanded nothing is cut off, so keep the last answer to keep the button
            if (!this.expanded) {
                this.isClamped = description.scrollHeight > description.clientHeight;
            }
        });
        this.resizeObserver.observe(description);
    },
    beforeUnmount() {
        this.resizeObserver?.disconnect();
    },
    methods: { formatDate },
});
</script>

<template>
    <article class="row">
        <img :src="project.image" :alt="project.title" class="thumbnail" />

        <div class="details">
            <div class="heading">
                <h3 class="title">{{ project.title }}</h3>
                <p v-if="project.startDate && project.endDate" class="date">
                    {{ project.startDate }} — {{ project.endDate }}
                </p>
                <p v-else-if="project.pushedAt" class="date">
                    Last updated: {{ formatDate(project.pushedAt) }}
                </p>
            </div>
            <p v-if="project.caption" class="caption">{{ project.caption }}</p>

            <p ref="description" :class="['description', { clamped: !expanded }]">
                {{ project.description }}
            </p>
            <button
                v-if="isClamped"
                type="button"
                class="more"
                :aria-expanded="expanded"
                @click="expanded = !expanded"
            >
                {{ expanded ? 'Show less' : 'Read more' }}
            </button>

            <p class="techs">{{ project.technologies.join(' · ') }}</p>
            <LanguageStripe v-if="project.languages" :languages="project.languages" />
            <ProjectLinks :project="project" class="row-links" />
        </div>
    </article>
</template>

<style scoped>
.row {
    display: grid;
    grid-template-columns: 96px 1fr;
    gap: 16px;
    padding: 16px 20px;
    border-top: 1px solid var(--color-border);
}
.thumbnail {
    width: 96px;
    height: 64px;
    object-fit: contain;
}
.details {
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 0;
}
.heading {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: baseline;
    gap: 0 12px;
}
.title {
    font-size: 1.05em;
    font-weight: bold;
}
.date,
.caption,
.techs {
    font-size: 0.85em;
    color: var(--color-text-muted);
}
.description {
    font-size: 0.95em;
    color: var(--color-text-secondary);
}
.description.clamped {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    overflow: hidden;
}
.more {
    align-self: flex-start;
    font: inherit;
    font-size: 0.85em;
    padding: 0;
    border: none;
    background: none;
    color: var(--color-primary);
    cursor: pointer;
}

/* Plain text links here, so the outlined buttons stay a featured-project thing */
.row-links {
    gap: 16px;
}
.row-links :deep(.btn) {
    padding: 0;
    border: none;
    font-size: 0.85em;
    color: var(--color-primary);
}
.row-links :deep(.btn:hover) {
    background: transparent;
    text-decoration: underline;
}

@media (max-width: 768px) {
    .row {
        grid-template-columns: 56px 1fr;
        gap: 12px;
        padding: 14px;
    }
    .thumbnail {
        width: 56px;
        height: 40px;
    }
}
</style>
