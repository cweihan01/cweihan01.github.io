<script lang="ts">
import { defineComponent } from 'vue';
import SectionWrapper from './SectionWrapper.vue';
import ExperienceDetail from './ExperienceDetail.vue';
import { useIsMobile } from '@/composables/useIsMobile';
import { experiences } from '@/data';
import type { Experience, ExperienceCategory } from '@/types/experience';

interface Group {
    category: ExperienceCategory;
    label: string;
    items: Experience[];
}

const groups: Group[] = [
    {
        category: 'internship',
        label: 'Internships',
        items: experiences.filter((e) => e.category === 'internship'),
    },
    {
        category: 'campus',
        label: 'Research & Campus',
        items: experiences.filter((e) => e.category === 'campus'),
    },
];

export default defineComponent({
    name: 'ExperienceSection',
    components: {
        SectionWrapper,
        ExperienceDetail,
    },
    setup() {
        return { isMobile: useIsMobile() };
    },
    data(): {
        groups: Group[];
        category: ExperienceCategory;
        /** Each tab remembers its own selected role. */
        selection: Record<ExperienceCategory, Experience>;
        /** Which way the content slides when switching tabs. */
        slide: 'slide-left' | 'slide-right';
        /** Only used on mobile, where the selected card can be collapsed. */
        expanded: boolean;
    } {
        return {
            groups,
            category: 'internship',
            selection: { internship: groups[0].items[0], campus: groups[1].items[0] },
            slide: 'slide-left',
            expanded: true,
        };
    },
    computed: {
        items(): Experience[] {
            return this.groups.find((g) => g.category === this.category)!.items;
        },
        selected(): Experience {
            return this.selection[this.category];
        },
    },
    methods: {
        selectCategory(category: ExperienceCategory) {
            if (category === this.category) return;
            this.slide = category === 'campus' ? 'slide-left' : 'slide-right';
            this.category = category;
            this.expanded = true;
        },
        isSelected(experience: Experience): boolean {
            // Compare by value: `selected` is a reactive proxy of the original object
            return (
                experience.company === this.selected.company &&
                experience.startDate === this.selected.startDate
            );
        },
        async select(experience: Experience, event: MouseEvent) {
            const card = event.currentTarget as HTMLElement;
            this.expanded = this.isSelected(experience) ? !this.expanded : true;
            this.selection[this.category] = experience;

            if (this.isMobile && !this.expanded) return;

            // Wait for the old details to close so the scroll target is in its final place
            await this.$nextTick();
            const box = this.$refs.box as HTMLElement;
            // On mobile, a role far down the list would open off screen if we scrolled to the top
            const distance = card.getBoundingClientRect().top - box.getBoundingClientRect().top;
            const target = this.isMobile && distance > window.innerHeight / 2 ? card : box;
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        },
    },
});
</script>

<template>
    <SectionWrapper sectionId="experience" title="Experience">
        <div ref="box" class="experience">
            <div class="tabs">
                <button
                    v-for="group in groups"
                    :key="group.category"
                    type="button"
                    :class="['tab', group.category, { active: category === group.category }]"
                    :aria-pressed="category === group.category"
                    @click="selectCategory(group.category)"
                >
                    {{ group.label }}
                </button>
            </div>

            <Transition :name="slide" mode="out-in">
                <div :key="category" :class="['layout', category]">
                    <ol class="timeline">
                        <li
                            v-for="experience in items"
                            :key="experience.company + experience.startDate"
                            :class="['entry', { active: isSelected(experience) }]"
                        >
                            <button
                                type="button"
                                class="card"
                                :aria-expanded="
                                    isMobile ? isSelected(experience) && expanded : undefined
                                "
                                :aria-current="isSelected(experience) ? 'true' : undefined"
                                @click="select(experience, $event)"
                            >
                                <span class="card-head">
                                    <span class="card-company">{{ experience.company }}</span>
                                    <span v-if="experience.focus" class="card-focus">
                                        {{ experience.focus }}
                                    </span>
                                </span>
                                <span class="card-meta">
                                    {{ experience.title }} · {{ experience.location }}
                                </span>
                                <span class="card-meta">
                                    {{ experience.startDate }} — {{ experience.endDate }}
                                </span>
                            </button>

                            <ExperienceDetail
                                v-if="isMobile && isSelected(experience) && expanded"
                                :experience="experience"
                                class="panel inline"
                            />
                        </li>
                    </ol>

                    <div v-if="!isMobile" class="panel-column">
                        <Transition name="fade" mode="out-in">
                            <ExperienceDetail
                                :key="selected.company + selected.startDate"
                                :experience="selected"
                                class="panel"
                            />
                        </Transition>
                    </div>
                </div>
            </Transition>
        </div>
    </SectionWrapper>
</template>

<style scoped>
.experience {
    max-width: 1100px;
    margin: 0 auto;
    background: #fff;
    border: 1px solid #e3e3e3;
    border-radius: 15px;
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.05);
    /* Leave room for the navbar when scrolling here */
    scroll-margin-top: 70px;
    overflow: clip;
}

.tabs {
    display: grid;
    grid-template-columns: 1fr 1fr;
    border-bottom: 1px solid #e9e9e9;
}
.tab {
    font: inherit;
    font-weight: bold;
    padding: 12px;
    border: none;
    border-bottom: 3px solid transparent;
    background: #fafafa;
    color: #666;
    cursor: pointer;
    transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease;
}
.tab:hover {
    color: var(--accent-text);
}
.tab.active {
    background: var(--accent-tint);
    border-bottom-color: var(--accent);
    color: var(--accent-text);
}

.layout {
    display: grid;
    grid-template-columns: minmax(300px, 2fr) 3fr;
}

/* One color per group, also picked up by the details panel's tech tags */
.internship {
    --accent: rgb(93, 93, 241);
    --accent-tint: #eeeefd;
    --accent-text: #3d3db0;
}
.campus {
    --accent: #0f8f83;
    --accent-tint: #e3f4f2;
    --accent-text: #0b6b62;
}

.timeline {
    list-style: none;
    padding: 12px;
    border-right: 1px solid #e9e9e9;
}
.entry {
    position: relative;
    padding-left: 24px;
}
/* Line between dots */
.entry::before {
    content: '';
    position: absolute;
    top: 0;
    bottom: 0;
    left: 6px;
    width: 2px;
    background: var(--accent-tint);
}
.entry:first-child::before {
    top: 16px;
}
.entry:last-child::before {
    bottom: calc(100% - 16px);
}
/* Dot (diamond for campus, so the groups don't rely on color alone) */
.entry::after {
    content: '';
    position: absolute;
    top: 11px;
    left: 2px;
    width: 10px;
    height: 10px;
    border: 2px solid var(--accent);
    border-radius: 50%;
    background: #fff;
}
.campus .entry::after {
    border-radius: 2px;
    transform: rotate(45deg);
}
.entry.active::after {
    background: var(--accent);
    box-shadow: 0 0 0 3px var(--accent-tint);
}

.card {
    display: flex;
    flex-direction: column;
    width: 100%;
    padding: 5px 10px;
    font: inherit;
    text-align: left;
    background: transparent;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    transition: background 0.2s ease;
    scroll-margin-top: 80px;
}
.card:hover {
    background: #f4f4f4;
}
.entry.active .card {
    background: var(--accent-tint);
}
.card-head {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 8px;
}
.card-company {
    font-weight: bold;
    color: #222;
    line-height: 1.35;
}
.card-focus {
    flex-shrink: 0;
    padding: 0 8px;
    border-radius: 999px;
    background: var(--accent-tint);
    color: var(--accent-text);
    font-size: 0.8em;
}
.entry.active .card-focus {
    background: #fff;
}
.card-meta {
    font-size: 0.85em;
    color: #666;
}

.panel {
    padding: 28px;
}

.fade-enter-active,
.fade-leave-active {
    transition: opacity 0.15s ease;
}
.fade-enter-from,
.fade-leave-to {
    opacity: 0;
}

.slide-left-enter-active,
.slide-left-leave-active,
.slide-right-enter-active,
.slide-right-leave-active {
    transition: transform 0.2s ease, opacity 0.2s ease;
}
.slide-left-enter-from,
.slide-right-leave-to {
    transform: translateX(60px);
    opacity: 0;
}
.slide-left-leave-to,
.slide-right-enter-from {
    transform: translateX(-60px);
    opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
    .slide-left-enter-active,
    .slide-left-leave-active,
    .slide-right-enter-active,
    .slide-right-leave-active {
        transition: none;
    }
}

@media (max-width: 768px) {
    .layout {
        display: block;
    }
    .timeline {
        border-right: none;
    }
    .panel.inline {
        margin: 4px 0 8px;
        padding: 16px;
        border: 1px solid #e3e3e3;
        border-radius: 10px;
    }
    /* The row above already shows this */
    .panel.inline :deep(.heading) {
        display: none;
    }
    /* Without the heading, the first item needs no top gap */
    .panel.inline :deep(.heading + *) {
        margin-top: 0;
    }
}
</style>
