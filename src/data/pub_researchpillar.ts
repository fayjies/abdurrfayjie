export type ResearchPillar =
    | "learning"
    | "perception-vision"
    | "intelligent-systems"
    | "precision";

export interface PillarPublication {
    bibKey: string;          // Matches @article{bibKey, ...} in publications.bib
    question: string;        // Central question for this card
    pillars: ResearchPillar[];
    abstract?: string;
    figure?: string;
    url?: string;            // Optional override for "Read more"
}

export const PUBLICATIONS: PillarPublication[] = [];