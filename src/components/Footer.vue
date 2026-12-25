<script lang="ts">
import { defineComponent } from 'vue';
import SectionWrapper from './SectionWrapper.vue';
import { fetchLatestCommits } from '@/api/github';
import { about } from '@/data';
import type { AboutInfo } from '@/types/about';
import type { GithubCommit } from '@/types/github';

export default defineComponent({
    name: 'FooterSection',
    components: {
        SectionWrapper,
    },
    data(): {
        about: AboutInfo;
        showCommits: boolean;
        commits: GithubCommit[];
    } {
        return {
            about,
            showCommits: false,
            commits: [],
        };
    },
    computed: {
        lastUpdatedDatetime(): string | undefined {
            // Use the date from the most recent commit
            if (this.commits.length) {
                return this.formatDate(this.commits[0].commit.author?.date);
            }
            return undefined;
        },
    },
    async created() {
        // Fetch the 10 most recent commits once component created
        this.commits = await fetchLatestCommits(this.about.repoPath, 10);
    },
    methods: {
        toggleCommits() {
            this.showCommits = !this.showCommits;
        },
        formatDate(dateString?: string): string {
            if (!dateString) return 'N/A';
            const date = new Date(dateString);
            return new Intl.DateTimeFormat('en-US', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
                hour: 'numeric',
                minute: 'numeric',
            }).format(date);
        },
    },
});
</script>

<template>
    <footer class="footer">
        <SectionWrapper sectionId="footer" title="" alt>
            <!-- Title and footnote -->
            <div class="footer-header">
                <h2 class="footer-title">Contact Me!</h2>
                <p class="footer-subtitle">
                    {{ about.footnote }}
                </p>
            </div>

            <!-- Body -->
            <div class="footer-body">
                <!-- Social links -->
                <p class="footer-text text-md">
                    Contact me at
                    <a :href="`mailto:${about.email}`" target="_blank">{{ about.email }}</a>
                </p>
                <div class="icons-container">
                    <a :href="about.linkedin" target="_blank" aria-label="LinkedIn">
                        <fa-icon icon="fab fa-linkedin" size="2x" class="social-icons" />
                    </a>
                    <a :href="about.github" target="_blank" aria-label="GitHub">
                        <fa-icon icon="fab fa-github" size="2x" class="social-icons" />
                    </a>
                </div>

                <!-- Made with -->
                <p class="footer-text text-sm">
                    Made with
                    <fa-icon icon="fas fa-mug-hot" style="color: #967259" />
                    by {{ about.firstName }} using
                    <a href="https://vuejs.org/" target="_blank" style="color: #42b883">
                        <fa-icon icon="fab fa-vuejs" />
                    </a>
                </p>

                <!-- Source code link -->
                <p class="footer-text text-sm">
                    <a :href="about.sourceCode" target="_blank"> Source Code </a>
                </p>

                <!-- Last updated datetime and latest updates -->
                <div class="footer-updates text-sm">
                    <p class="footer-text">Last updated: {{ lastUpdatedDatetime }}</p>

                    <!-- Dropdown tab to view latest commits -->
                    <div class="footer-text">
                        <span class="dropdown-header" @click="toggleCommits">
                            Latest updates
                            <fa-icon
                                :icon="showCommits ? 'fas fa-caret-up' : 'fas fa-caret-down'"
                                size="lg"
                            />
                        </span>
                    </div>

                    <!-- Latest commits table -->
                    <div v-if="showCommits" class="commits-dropdown">
                        <table class="commits-table">
                            <thead>
                                <tr>
                                    <th>No.</th>
                                    <th>Date</th>
                                    <th>Description</th>
                                    <th>Link</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="(commit, index) in commits" :key="commit.sha">
                                    <td>{{ index + 1 }}</td>
                                    <td>
                                        {{ formatDate(commit.commit.author?.date) }}
                                    </td>
                                    <td>{{ commit.commit.message.split('\n')[0] }}</td>
                                    <td>
                                        <a :href="commit.html_url" target="_blank">View</a>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </SectionWrapper>
    </footer>
</template>

<style scoped>
.footer {
    border-top: 2px solid var(--color-border);
    text-align: center;
}

.footer-header {
    margin-bottom: 20px;
}

.footer-title {
    font-size: 2.6em;
    color: var(--color-text);
    margin: 0;
    margin-bottom: 10px;
}

.footer-subtitle {
    font-size: 1.1em;
    color: var(--color-text-muted);
    margin: 5px 0 15px 0;
}

.icons-container {
    display: flex;
    justify-content: center;
    gap: 20px;
    margin-bottom: 10px;
}

.social-icons {
    color: var(--color-icon);
}

.footer-body {
    display: flex;
    flex-direction: column;
    gap: 5px;
    color: var(--color-text-secondary);
}

.footer-text {
    margin: 0;
}

.footer a {
    color: var(--color-primary);
    text-decoration: none;
    font-weight: bold;
    border-radius: 2px;
}

.footer a:hover {
    text-decoration: underline;
}

.text-md {
    font-size: 1em;
}

.text-sm {
    font-size: 0.9em;
}

.footer-updates {
    margin-top: 5px;
}

.dropdown-header {
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 10px;
    color: var(--color-text-secondary);
    font-weight: bold;
}

.commits-dropdown {
    margin-top: 10px;
    overflow-x: auto;
}

.commits-table {
    width: 100%;
    border-collapse: separate;
    border-spacing: 0;
    margin: 0 auto;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.commits-table th,
.commits-table td {
    border: 1px solid var(--color-border);
    padding: 10px;
    text-align: center;
}

.commits-table th {
    background: var(--color-surface-muted);
    font-weight: bold;
}

.commits-table tr:nth-child(even) {
    background: var(--color-surface-muted);
}

.commits-table tr:hover {
    background: var(--color-primary-tint);
}
</style>
