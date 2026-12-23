<script lang="ts">
import { defineComponent, type PropType } from 'vue';
import type { GithubLanguages } from '@/types/github';

/** GitHub's colors, except Python: theirs is too close to TypeScript's blue. Others show in grey. */
const LANGUAGE_COLORS: Record<string, string> = {
    TypeScript: '#3178c6',
    JavaScript: '#f1e05a',
    Python: '#2f9e44',
    HTML: '#e34c26',
    CSS: '#663399',
    Dart: '#00b4ab',
    Vue: '#41b883',
};

/** One thin bar split by language. Shows the first three. */
export default defineComponent({
    name: 'LanguageStripe',
    props: {
        languages: {
            type: Object as PropType<GithubLanguages>,
            required: true,
        },
    },
    computed: {
        parts(): { name: string; percentage: string; color: string }[] {
            const entries = Object.entries(this.languages);
            const total = entries.reduce((sum, [, bytes]) => sum + bytes, 0);
            if (total === 0) return [];
            // GitHub lists the biggest first
            return entries.slice(0, 3).map(([name, bytes]) => ({
                name,
                percentage: ((bytes / total) * 100).toFixed(1),
                color: LANGUAGE_COLORS[name] ?? 'var(--color-text-muted)',
            }));
        },
    },
});
</script>

<template>
    <div v-if="parts.length" class="stripe">
        <div class="bar" aria-hidden="true">
            <span
                v-for="part in parts"
                :key="part.name"
                :style="{ width: part.percentage + '%', background: part.color }"
            ></span>
        </div>
        <span v-for="part in parts" :key="part.name" class="legend">
            <span class="dot" :style="{ background: part.color }"></span>
            {{ part.name }} {{ part.percentage }}%
        </span>
    </div>
</template>

<style scoped>
.stripe {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 4px 12px;
    font-size: 0.8em;
    color: var(--color-text-muted);
}
.bar {
    display: flex;
    width: 140px;
    height: 6px;
    border-radius: 3px;
    background: var(--color-border);
    overflow: hidden;
}
.legend {
    display: inline-flex;
    align-items: center;
    gap: 5px;
}
.dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
}
</style>
