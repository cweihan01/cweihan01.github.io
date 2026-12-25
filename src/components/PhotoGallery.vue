<script lang="ts">
import { defineComponent, type PropType } from 'vue';
import PhotoFrame from './PhotoFrame.vue';
import type { GalleryPhoto } from '@/types/about';

const AUTOPLAY_MS = 4000;

export default defineComponent({
    name: 'PhotoGallery',
    components: {
        PhotoFrame,
    },
    props: {
        photos: {
            type: Array as PropType<GalleryPhoto[]>,
            required: true,
        },
    },
    data() {
        return {
            current: 0,
            paused: false, // hovered or focused
            visible: false, // on screen
            timer: 0 as number,
            observer: null as IntersectionObserver | null,
        };
    },
    computed: {
        hasMany(): boolean {
            return this.photos.length > 1;
        },
    },
    methods: {
        goTo(index: number) {
            const track = this.$refs.track as HTMLElement;
            const i = (index + this.photos.length) % this.photos.length;
            track.scrollTo({ left: i * track.clientWidth, behavior: 'smooth' });
        },
        select(index: number) {
            this.goTo(index);
            this.restartAutoplay();
        },
        onScroll() {
            const track = this.$refs.track as HTMLElement;
            this.current = Math.round(track.scrollLeft / track.clientWidth);
        },
        restartAutoplay() {
            clearInterval(this.timer);
            if (!this.hasMany || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
            this.timer = window.setInterval(() => {
                if (!this.paused && this.visible) this.goTo(this.current + 1);
            }, AUTOPLAY_MS);
        },
    },
    mounted() {
        this.observer = new IntersectionObserver(
            ([entry]) => {
                this.visible = entry.isIntersecting;
            },
            { threshold: 0.5 }
        );
        this.observer.observe(this.$el as Element);
        this.restartAutoplay();
    },
    beforeUnmount() {
        clearInterval(this.timer);
        this.observer?.disconnect();
    },
});
</script>

<template>
    <div
        class="gallery"
        @mouseenter="paused = true"
        @mouseleave="paused = false"
        @focusin="paused = true"
        @focusout="paused = false"
    >
        <PhotoFrame>
            <div ref="track" class="track" @scroll.passive="onScroll" @touchstart.passive="restartAutoplay">
                <img
                    v-for="(photo, i) in photos"
                    :key="photo.src"
                    :src="photo.src"
                    :alt="photo.alt"
                    :loading="i ? 'lazy' : 'eager'"
                    draggable="false"
                    class="slide"
                />
            </div>

            <template v-if="hasMany">
                <button type="button" class="arrow prev" aria-label="Previous photo" @click="select(current - 1)">
                    <fa-icon icon="fas fa-chevron-left" />
                </button>
                <button type="button" class="arrow next" aria-label="Next photo" @click="select(current + 1)">
                    <fa-icon icon="fas fa-chevron-right" />
                </button>
            </template>
        </PhotoFrame>

        <div v-if="hasMany" class="dots">
            <button
                v-for="(photo, i) in photos"
                :key="photo.src"
                type="button"
                :class="['dot', { active: i === current }]"
                :aria-label="`Show photo ${i + 1}`"
                :aria-current="i === current"
                @click="select(i)"
            />
        </div>
    </div>
</template>

<style scoped>
.gallery {
    flex-shrink: 0;
    width: clamp(220px, 26vw, 300px);
}

.track {
    display: flex;
    height: 100%;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    scrollbar-width: none;
}
.track::-webkit-scrollbar {
    display: none;
}

.slide {
    flex: 0 0 100%;
    width: 100%;
    height: 100%;
    object-fit: cover;
    scroll-snap-align: start;
    user-select: none;
}

.arrow {
    position: absolute;
    top: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    border: none;
    border-radius: 50%;
    background: color-mix(in srgb, var(--color-surface) 85%, transparent);
    color: var(--color-text);
    cursor: pointer;
    opacity: 0;
    transform: translateY(-50%);
    transition: opacity 0.2s ease;
}
.prev {
    left: 8px;
}
.next {
    right: 8px;
}
.gallery:hover .arrow,
.arrow:focus-visible {
    opacity: 1;
}

.dots {
    display: flex;
    justify-content: center;
    gap: 6px;
    margin-top: 14px;
}
.dot {
    width: 8px;
    height: 8px;
    padding: 0;
    border: none;
    border-radius: 999px;
    background: var(--color-border);
    cursor: pointer;
    transition:
        width 0.25s ease,
        background-color 0.25s ease;
}
.dot.active {
    width: 20px;
    background: var(--color-primary);
}

@media (hover: none) {
    .arrow {
        display: none;
    }
}
</style>
