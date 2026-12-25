<script lang="ts">
import { defineComponent } from 'vue';
import SectionWrapper from './SectionWrapper.vue';
import PhotoGallery from './PhotoGallery.vue';
import { about } from '@/data';

export default defineComponent({
    name: "AboutSection",
    data() {
        return {
            about,
        };
    },
    components: {
        SectionWrapper,
        PhotoGallery,
    },
});
</script>

<template>
    <SectionWrapper sectionId="about" alt>
        <div class="about-section">
            <PhotoGallery :photos="about.gallery" />
            <div class="about-content">
                <h2 class="about-title">About Me</h2>
                <p class="about-paragraph">
                    {{ about.description }}
                </p>
            </div>
        </div>
    </SectionWrapper>
</template>

<style scoped>
.about-section {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    gap: 60px;
    padding-bottom: 20px;
}

.about-content {
    max-width: 600px;
}

.about-title {
    text-align: center;
    font-size: 3em;
    color: var(--color-text);
    margin-bottom: 20px;
}

.about-paragraph {
    font-size: 1.2em;
    color: var(--color-text-secondary);
    line-height: 1.8;
    text-align: justify;
}

@media (max-width: 768px) {
    .about-section {
        flex-direction: column;
        gap: 28px;
        text-align: center;
    }

    .about-content {
        max-width: 100%;
    }
}
</style>
