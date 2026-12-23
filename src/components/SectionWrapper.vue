<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
    name: 'SectionWrapper',
    props: {
        title: {
            type: String,
            default: '',
        },
        /** Use the alternate background color */
        alt: {
            type: Boolean,
            default: false,
        },
        /** Content width within the section */
        isContentSize: {
            type: Boolean,
            default: true,
        },
        sectionId: {
            type: String,
            required: true,
        },
    },
    data(): {
        windowWidth: number;
    } {
        return {
            windowWidth: window.innerWidth, // Track the window size
        };
    },
    computed: {
        contentWidth(): string {
            // Return 100% on small screens or based on isContentSize
            if (this.windowWidth <= 768) return '100%';
            else if (this.windowWidth <= 1024) return this.isContentSize ? '90%' : '100%';
            else return this.isContentSize ? '80%' : '100%';
            // return this.windowWidth <= 768 ? '100%' : this.isContentSize ? '80%' : '100%';
        },
    },
    mounted() {
        window.addEventListener('resize', this.updateWindowWidth);
    },
    beforeUnmount() {
        window.removeEventListener('resize', this.updateWindowWidth);
    },
    methods: {
        updateWindowWidth() {
            this.windowWidth = window.innerWidth;
        },
    },
});
</script>

<template>
    <div :class="['section-wrapper', { alt }]" :id="sectionId">
        <div class="section-content" :style="{ width: contentWidth }">
            <h2 class="section-title" v-if="title">{{ title }}</h2>
            <slot></slot>
        </div>
    </div>
</template>

<style scoped>
.section-wrapper {
    background: var(--color-page);
    margin-bottom: 0px;
    padding: 20px;
    box-shadow: 0 2px rgba(0, 0, 0, 0.1);
}
.section-wrapper.alt {
    background: var(--color-page-alt);
}

.section-title {
    text-align: center;
    font-size: 3em;
    color: var(--color-text);
    margin-bottom: 20px;
}

.section-content {
    max-width: 1824px;
    margin: auto;
    padding: 10px 0;
}
</style>
