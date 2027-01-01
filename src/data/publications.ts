export type ResearchPillar =
    | "learning"
    | "perception-vision"
    | "intelligent-systems"
    | "precision";

export interface PillarPublication {
    title: string;
    authors: string;
    venue: string;
    year: string | number;
    pillars: ResearchPillar[];
    abstract?: string;
    url?: string;
    figure?: string;
}

export const PUBLICATIONS: PillarPublication[] = [];
