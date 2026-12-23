<script lang="ts">
import { defineComponent } from 'vue';
import ProjectCard from './ProjectCard.vue';
import ProjectRow from './ProjectRow.vue';
import SectionWrapper from './SectionWrapper.vue';
import { fetchReposWithLanguages } from '@/api/github';
import { projects as staticProjects, projectsGenerated } from '@/data';
import type { GithubRepoWithLanguages } from '@/types/github';
import type { Project } from '@/types/project';

export default defineComponent({
    name: 'ProjectsSection',
    components: {
        ProjectCard,
        ProjectRow,
        SectionWrapper,
    },
    data(): {
        projects: Project[];
        showOthers: boolean;
    } {
        return {
            projects: [],
            showOthers: false,
        };
    },
    computed: {
        featured(): Project[] {
            return this.projects.filter((p) => p.featured);
        },
        others(): Project[] {
            return this.projects.filter((p) => !p.featured);
        },
        /** Names what's inside the closed drawer. */
        otherTitles(): string {
            return this.others.map((p) => p.title).join(' · ');
        },
    },
    async created() {
        try {
            const githubProjects = staticProjects.filter((p) => p.repoName);
            const fullNames = githubProjects.map((p) => `cweihan01/${p.repoName}`);

            // Use cached data in dev; fetch from API in prod.
            // Cache order matches projects that have a repoName, not the GitHub `name` field.
            const githubRepos = import.meta.env.DEV
                ? projectsGenerated
                : await fetchReposWithLanguages(fullNames);

            const githubByRepoName = new Map<string, GithubRepoWithLanguages | null>(
                githubProjects.map((project, i) => [project.repoName as string, githubRepos[i] ?? null]),
            );

            // Combine static project data with fetched data from API
            this.projects = staticProjects.map((project) => {
                const gh = project.repoName ? githubByRepoName.get(project.repoName) : undefined;
                return {
                    ...project,
                    stargazersCount: gh?.stargazers_count,
                    pushedAt: gh?.pushed_at,
                    repoLink: gh?.html_url,
                    languages: gh?.languages,
                };
            });
        } catch (error) {
            console.error('Error fetching GitHub repository data:', error);
        }
    },
});
</script>

<template>
    <SectionWrapper sectionId="projects" title="Projects" alt>
        <div class="projects-container">
            <ProjectCard
                v-for="(project, index) in featured"
                :key="project.title"
                :project="project"
                :index="index"
            />

            <div v-if="others.length" :class="['drawer', { open: showOthers }]">
                <button
                    type="button"
                    class="drawer-header"
                    aria-controls="other-projects"
                    :aria-expanded="showOthers"
                    @click="showOthers = !showOthers"
                >
                    <span class="drawer-title">More projects ({{ others.length }})</span>
                    <span class="drawer-preview">{{ otherTitles }}</span>
                    <fa-icon icon="fas fa-chevron-down" class="drawer-chevron" />
                </button>

                <!-- Always rendered so the height can animate; hidden from focus while closed -->
                <div id="other-projects" class="drawer-panel">
                    <div class="drawer-clip">
                        <div class="rows">
                            <ProjectRow
                                v-for="project in others"
                                :key="project.title"
                                :project="project"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </SectionWrapper>
</template>

<style scoped>
.projects-container {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 20px;
    width: 100%;
    max-width: 1100px;
    margin: 0 auto;
    flex-direction: column;
    gap: 50px;
}

.drawer {
    width: 100%;
    /* Sit closer to the last card than the cards sit to each other */
    margin-top: -26px;
    /* One box around the header and the tiles, so they read as a single thing */
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: 15px;
    overflow: hidden;
}
.drawer-header {
    display: flex;
    align-items: center;
    gap: 16px;
    width: 100%;
    padding: 14px 20px;
    font: inherit;
    text-align: left;
    background: transparent;
    border: none;
    cursor: pointer;
    transition: background 0.2s ease;
}
.drawer-header:hover {
    background: var(--color-primary-tint);
}
.drawer-title {
    font-weight: bold;
    color: var(--color-text);
    white-space: nowrap;
}
.drawer-preview {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    color: var(--color-text-muted);
}
.drawer-chevron {
    color: var(--color-primary);
    transition: transform 0.3s ease;
}
.open .drawer-chevron {
    transform: rotate(180deg);
}

/* Animating a grid row from 0fr to 1fr slides open to whatever height the content needs */
.drawer-panel {
    display: grid;
    grid-template-rows: 0fr;
    visibility: hidden;
    transition: grid-template-rows 0.35s ease, visibility 0.35s;
}
.open .drawer-panel {
    grid-template-rows: 1fr;
    visibility: visible;
}
.drawer-clip {
    min-height: 0;
    overflow: hidden;
}
@media (prefers-reduced-motion: reduce) {
    .drawer-panel,
    .drawer-chevron {
        transition: none;
    }
}

</style>
