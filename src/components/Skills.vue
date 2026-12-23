<script lang="ts">
import { defineComponent } from 'vue';
import SectionWrapper from './SectionWrapper.vue';
import { skills } from '@/data';

export default defineComponent({
    name: 'SkillsSection',
    components: {
        SectionWrapper,
    },
    data() {
        return {
            groups: skills,
            /** Set once the section scrolls into view, which starts the chip animation. */
            visible: false,
        };
    },
    mounted() {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    this.visible = true;
                    observer.disconnect();
                }
            },
            { threshold: 0.3 }
        );
        observer.observe(this.$refs.list as Element);
    },
});
</script>

<template>
    <SectionWrapper sectionId="skills" title="Skills">
        <dl ref="list" :class="['skills', { visible }]">
            <div v-for="(group, row) in groups" :key="group.name" class="group">
                <dt class="group-label">{{ group.label }}</dt>
                <dd>
                    <ul class="chips">
                        <li
                            v-for="(skill, column) in group.skills"
                            :key="skill.name"
                            class="chip"
                            :style="{ animationDelay: `${row * 120 + column * 40}ms` }"
                        >
                            <fa-icon v-if="skill.icon" :icon="skill.icon" class="chip-icon" />
                            {{ skill.name }}
                        </li>
                    </ul>
                </dd>
            </div>
        </dl>
    </SectionWrapper>
</template>

<style scoped>
.skills {
    max-width: 1100px;
    margin: 0 auto;
    padding: 4px 24px;
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: 15px;
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.05);
}

.group {
    display: grid;
    grid-template-columns: 120px 1fr;
    gap: 12px;
    padding: 16px 0;
}
.group + .group {
    border-top: 1px solid var(--color-border);
}

.group-label {
    /* Lines the label up with the first row of chips */
    padding-top: 5px;
    font-weight: bold;
    color: var(--color-text);
}

.chips {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    padding: 0;
    list-style: none;
}

.chip {
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 5px 12px;
    border-radius: 999px;
    background: var(--color-primary-tint);
    color: var(--color-primary);
    /* Hidden until the section scrolls into view */
    opacity: 0;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.visible .chip {
    opacity: 1;
    /* `backwards` hides a chip during its delay, then leaves transform free for hover */
    animation: chip-in 0.4s ease backwards;
}
.chip:hover {
    transform: translateY(-3px);
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.12);
}

@keyframes chip-in {
    from {
        opacity: 0;
        transform: translateY(12px);
    }
}

@media (prefers-reduced-motion: reduce) {
    .chip {
        opacity: 1;
        transition: none;
    }
    .visible .chip {
        animation: none;
    }
}

@media (max-width: 768px) {
    .skills {
        padding: 4px 14px;
    }

    .group {
        grid-template-columns: 1fr;
        gap: 6px;
    }
}
</style>
