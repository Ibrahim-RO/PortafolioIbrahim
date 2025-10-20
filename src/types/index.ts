export interface ContactType {
    name: string
    description: string
    image: ImageMetadata
}

export interface ExperienceType {
    name: string;
    date: string;
    description: string;
}

export interface ProjectType {
    title: string;
    description: string;
    image: string;
    github?: string;
    preview?: string;
    technologies: never[];
}