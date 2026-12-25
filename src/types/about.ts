/** Shape of `src/assets/data/about.json`. */

export interface GalleryPhoto {
    src: string;  // Path under `public/`
    alt: string;
}

export interface AboutInfo {
    firstName: string;
    lastName: string;
    education: string;
    role: string;
    focus: string[];
    previously: string[];
    location: string;
    summary: string;
    email: string;
    linkedin: string;
    github: string;
    portrait: string;
    gallery: GalleryPhoto[];
    description: string;
    footnote: string;
    repoPath: string;
    sourceCode: string;
}
