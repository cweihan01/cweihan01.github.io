<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
    name: "ScrollProgress",
    props: {
        visible: { type: Boolean, default: false },
    },
    data(): {
        progress: number;
        frame: number;
    } {
        return {
            progress: 0,
            frame: 0,
        };
    },
    methods: {
        update() {
            this.frame = 0;
            const scrollable = document.documentElement.scrollHeight - window.innerHeight;
            this.progress = scrollable > 0 ? Math.min(window.scrollY / scrollable, 1) : 0;
        },

        // Batches scroll events into one update per animation frame
        requestUpdate() {
            if (!this.frame) this.frame = requestAnimationFrame(this.update);
        },
    },
    mounted() {
        this.update();
        window.addEventListener('scroll', this.requestUpdate, { passive: true });
        window.addEventListener('resize', this.requestUpdate);
    },
    beforeUnmount() {
        window.removeEventListener('scroll', this.requestUpdate);
        window.removeEventListener('resize', this.requestUpdate);
        cancelAnimationFrame(this.frame);
    },
});
</script>

<template>
    <div
        :class="['scroll-progress', { visible }]"
        :style="{ '--progress': progress }"
        aria-hidden="true"
    >
        <div class="bar"></div>
    </div>
</template>

<style scoped>
.scroll-progress {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    z-index: 999;
    pointer-events: none;
    opacity: 0;
    transition: opacity 0.4s ease;
}

.scroll-progress.visible {
    opacity: 1;
}

.bar {
    height: 100%;
    background: var(--color-secondary);
    transform: scaleX(var(--progress));
    transform-origin: left;
}
</style>
