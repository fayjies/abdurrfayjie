export type ResearchPillar =
    | "learning"
    | "perception-vision"
    | "intelligent-systems"
    | "precision";

export interface PillarEntry {
    bibKey: string;
    question: string;
    abstract?: string;
    hash?: string[];
    figure?: string;
    url?: string;
}