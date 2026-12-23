/** Shape of each entry in `src/assets/data/experiences.json`. */

export type ExperienceCategory = 'internship' | 'campus';

export interface CaseStudy {
    problem: string;
    work: string;
    outcome: string;
}

export interface Experience {
    title: string;
    company: string;
    category: ExperienceCategory;
    /** Short label shown in the timeline, e.g. "Full Stack". */
    focus?: string;
    technologies?: string[];
    location: string;
    startDate: string;
    endDate: string;
    description: string;
    points: string[];
    /** Longer write-up behind the bullets. Not displayed yet. */
    caseStudy?: CaseStudy;
}
