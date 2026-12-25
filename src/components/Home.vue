<script lang="ts">
import { defineComponent } from 'vue';
import { about } from '@/data';

export default defineComponent({
    name: 'HomePage',
    data() {
        return {
            about,
            hasClicked: false, // whether scroll down button has been clicked
            bounce: false, // whether scroll down button has bounced yet
            bounceTimer: 0 as number,
        };
    },
    methods: {
        scrollToBody() {
            if (!this.hasClicked) {
                this.hasClicked = true;
                clearTimeout(this.bounceTimer);
                this.bounce = false;
            }
            document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
        },
    },
    mounted() {
        // After 7s, if user still hasn't clicked, start bouncing the scroll down button
        this.bounceTimer = window.setTimeout(() => {
            if (!this.hasClicked) this.bounce = true;
        }, 7000);
    },
    beforeUnmount() {
        clearTimeout(this.bounceTimer);
    },
});
</script>

<template>
    <div class="home-page" id="home">
        <div class="hero">
            <div class="intro">
                <h1 class="name">Hi, I'm {{ about.firstName }}!</h1>
                <div class="role">
                    <span>{{ about.role }}</span>
                    <ul class="focus">
                        <li v-for="focus in about.focus" :key="focus">{{ focus }}</li>
                    </ul>
                </div>

                <p class="summary">{{ about.summary }}</p>

                <p class="facts">
                    <span><fa-icon icon="fas fa-graduation-cap" /> {{ about.education }}</span>
                    <span aria-hidden="true">·</span>
                    <span>
                        <fa-icon icon="fas fa-briefcase" /> Previously @
                        <template v-for="(company, i) in about.previously" :key="company">
                            <template v-if="i">, </template><strong>{{ company }}</strong>
                        </template>
                    </span>
                    <span aria-hidden="true">·</span>
                    <span><fa-icon icon="fas fa-location-dot" /> {{ about.location }}</span>
                </p>

                <div class="icons-container">
                    <a :href="about.linkedin" target="_blank" aria-label="LinkedIn">
                        <fa-icon icon="fab fa-linkedin" size="2x" class="social-icons" />
                    </a>
                    <a :href="about.github" target="_blank" aria-label="GitHub">
                        <fa-icon icon="fab fa-github" size="2x" class="social-icons" />
                    </a>
                    <a :href="`mailto:${about.email}`" target="_blank" aria-label="Email">
                        <fa-icon icon="fas fa-envelope" size="2x" class="social-icons" />
                    </a>
                </div>
            </div>

            <img :src="about.portrait" :alt="`${about.firstName} ${about.lastName}`" class="photo" />
        </div>

        <button
            type="button"
            aria-label="Scroll to about"
            :class="['scroll-button', { bounce }]"
            @click="scrollToBody"
        >
            <fa-icon icon="fas fa-angles-down" size="2x" />
        </button>
    </div>
</template>

<style scoped>
.home-page {
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;
    padding: 90px 24px 110px;
    /* A soft blue wash, strongest near the photo, fading into the page grey */
    background:
        radial-gradient(ellipse 60% 70% at 85% 35%, color-mix(in srgb, var(--color-primary) 16%, transparent), transparent 70%),
        radial-gradient(ellipse 50% 60% at 10% 95%, color-mix(in srgb, var(--color-secondary) 10%, transparent), transparent 70%),
        var(--color-page-alt);
}

.hero {
    display: flex;
    align-items: center;
    gap: 60px;
    width: 100%;
    max-width: 1100px;
}
.intro {
    flex: 1;
}

.name {
    font-size: clamp(2.2rem, 4.5vw, 3.2rem);
    font-weight: bold;
    line-height: 1.1;
    letter-spacing: -0.02em;
    color: var(--color-text);
}

.role {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px 12px;
    margin-top: 10px;
    font-size: 1.1em;
    font-style: italic;
    color: var(--color-text-muted);
}

.summary {
    max-width: 36em;
    margin-top: 16px;
    font-size: 1.1em;
    line-height: 1.6;
    color: var(--color-text-secondary);
}

/* Same look as the focus tags on the experience timeline */
.focus {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    padding: 0;
    list-style: none;
}
.focus li {
    padding: 3px 12px;
    border-radius: 999px;
    background: var(--color-primary-tint);
    color: var(--color-primary);
    font-size: 0.8em;
    font-style: normal;
    font-weight: bold;
}

.facts {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px 10px;
    margin-top: 18px;
    font-size: 0.95em;
    color: var(--color-text-muted);
}
.facts strong {
    font-weight: bold;
    color: var(--color-text-secondary);
}

.icons-container {
    display: flex;
    gap: 16px;
    margin-top: 20px;
}
.icons-container a {
    border-radius: 4px;
}
.icons-container a:hover {
    background-color: var(--color-primary-tint);

    .social-icons {
        color: var(--color-primary);
    }
}
.social-icons {
    color: var(--color-icon);
}

.photo {
    width: clamp(200px, 26vw, 320px);
    aspect-ratio: 1;
    object-fit: cover;
    border-radius: 24px;
    border: 6px solid var(--color-surface);
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.12);
}

.scroll-button {
    position: absolute;
    bottom: 40px;
    padding: 10px;
    background: transparent;
    border: none;
    color: var(--color-text);
    cursor: pointer;
    transition: transform 0.3s ease;
}
.scroll-button:hover {
    transform: translateY(-12px);
}
@keyframes scrollBounce {
    0%,
    100% {
        transform: translateY(0);
    }
    50% {
        transform: translateY(-30px);
    }
}
.scroll-button.bounce {
    animation: scrollBounce 0.6s ease-out 3; /* 3 bounces */
}

@media (max-width: 768px) {
    .hero {
        flex-direction: column-reverse;
        gap: 28px;
        text-align: center;
    }
    .role,
    .facts,
    .focus,
    .icons-container {
        justify-content: center;
    }
    .summary {
        margin-left: auto;
        margin-right: auto;
    }
    .photo {
        width: 160px;
    }
}

@media (prefers-reduced-motion: reduce) {
    .scroll-button.bounce {
        animation: none;
    }
}
</style>
