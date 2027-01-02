export type ResearchPillar =
    | "learning"
    | "perception-vision"
    | "intelligent-systems"
    | "precision";

export interface PillarEntry {
    bibKey?: string;
    bibKeys?: string[];
    title?: string;
    question: string;
    types?: string[];
    tabs?: string[];
    abstract?: string;
    note?: string;
    hash?: string[];
    figure?: string;
    url?: string;
    doc_url?: string | string[];
    read_label?: string | string[];
    code_url?: string;
    datasets?: { label: string; url: string }[];
}