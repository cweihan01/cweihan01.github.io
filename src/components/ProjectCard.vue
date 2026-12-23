<script lang="ts">
import { defineComponent, type DirectiveBinding, type PropType } from 'vue';
import { useIsMobile } from '@/composables/useIsMobile';
import type { Project } from '@/types/project';

export default defineComponent({
    name: 'ProjectCard',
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
    data(): {
        visible: boolean;
        intersected: Record<string, boolean>;
    } {
        return {
            visible: false,
            intersected: {},
        };
    },
    computed: {
        /** Turn languages (in bytes) to percentages (only keep top 3). */
        langPercentages(): Record<string, string> {
            const raw = this.project.languages || {};
            const entries = Object.entries(raw);
            const total = entries.reduce((sum, [, b]) => sum + b, 0);
            if (total === 0) return {};
            return Object.fromEntries(
                entries
                    .map(([lang, bytes]) => [lang, ((bytes / total) * 100).toFixed(1)])
                    .slice(0, 3)
            );
        },
    },
    methods: {
        formatDate(dateString?: string): string {
            if (!dateString) return 'N/A';
            const date = new Date(dateString);
            return new Intl.DateTimeFormat('en-US', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
            }).format(date);
        },
    },
    directives: {
        intersect: {
            mounted(el: HTMLElement, binding: DirectiveBinding<string>) {
                const lang = binding.value;
                const obs = new IntersectionObserver(
                    ([entry]) => {
                        if (entry.isIntersecting) {
                            (binding.instance as any).intersected[lang] = true;
                            obs.unobserve(el);
                        }
                    },
                    { threshold: 0.3 }
                );
                obs.observe(el);
            },
        },
    },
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

                <!-- Tech badges (desktop) -->
                <div v-if="!isMobile" class="techs-container">
                    <span v-for="(tech, i) in project.technologies" :key="i" class="tech-badge">
                        {{ tech }}
                    </span>
                </div>

                <!-- Languages progress bars (desktop) -->
                <div
                    class="languages-container"
                    v-if="!isMobile && Object.keys(langPercentages).length"
                >
                    <div
                        class="language-item"
                        v-for="(percentage, lang) in langPercentages"
                        :key="lang"
                    >
                        <span class="language-name">{{ lang }}</span>
                        <div class="progress-bar">
                            <div
                                class="progress"
                                v-intersect="lang"
                                :style="{ width: intersected[lang] ? percentage + '%' : '0%' }"
                            ></div>
                        </div>
                        <span class="percentage">{{ percentage }}%</span>
                    </div>
                </div>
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

                <div class="links-container">
                    <a v-if="project.repoLink" :href="project.repoLink" target="_blank" class="btn repo-btn">
                        <fa-icon icon="fab fa-github" size="lg" class="icon" /> Repo
                    </a>
                    <div v-for="(link, idx) in project.links" :key="idx">
                        <a :href="link.url" target="_blank" class="btn">
                            <fa-icon
                                :icon="link.icon || 'fas fa-arrow-up-right-from-square'"
                                size="lg"
                                class="icon"
                            />
                            {{ link.text }}
                        </a>
                    </div>
                </div>

                <!-- Bottom of card on mobile, hidden on desktop -->
                <div v-if="isMobile" class="techs-container">
                    <span v-for="(tech, i) in project.technologies" :key="i" class="tech-badge">
                        {{ tech }}
                    </span>
                </div>

                <div
                    class="languages-container"
                    v-if="isMobile && Object.keys(langPercentages).length"
                >
                    <div
                        class="language-item"
                        v-for="(percentage, lang) in langPercentages"
                        :key="lang"
                    >
                        <span class="language-name">{{ lang }}</span>
                        <div class="progress-bar">
                            <div
                                class="progress"
                                v-intersect="lang"
                                :style="{ width: intersected[lang] ? percentage + '%' : '0%' }"
                            ></div>
                        </div>
                        <span class="percentage">{{ percentage }}%</span>
                    </div>
                </div>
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

.techs-container {
    margin-top: 12px;
    display: flex !important;
    flex-wrap: wrap;
    gap: 6px !important;
}
.tech-badge {
    background: var(--color-surface-muted);
    color: var(--color-text);
    padding: 4px 8px;
    border-radius: 4px;
    font-size: 0.85em;
    border: 1px solid var(--color-text-muted);
}

.languages-container {
    margin-top: 12px;
    width: 100%;
}
.language-item {
    display: grid;
    grid-template-columns: 80px 1fr 50px;
    align-items: center;
    gap: 10px;
    margin-bottom: 6px;
}
.language-name {
    font-weight: bold;
    color: var(--color-text);
}
.progress-bar {
    width: 100%;
    height: 10px;
    background: var(--color-border);
    border-radius: 5px;
    overflow: hidden;
}
.progress {
    height: 100%;
    background: var(--color-primary);
    transition: width 0.4s ease;
}
.percentage {
    text-align: right;
    font-size: 0.85em;
    color: var(--color-text-muted);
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

.links-container {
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
    text-decoration: none;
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
