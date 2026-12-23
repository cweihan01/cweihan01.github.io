/** Shape of `src/assets/data/skills.json`. */

export interface Skill {
    name: string;
    /** Brand logo for the chip, if available. */
    icon?: string;
}

export interface SkillCategory {
    name: string;
    label: string;
    skills: Skill[];
}
