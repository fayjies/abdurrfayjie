import type { ResearchPillar, PillarEntry } from "./types";
import { LEARNING_ENTRIES } from "./learning";
import { PERCEPTION_VISION_ENTRIES } from "./perception-vision";
import { INTELLIGENT_SYSTEMS_ENTRIES } from "./intelligent-systems";
import { PRECISION_ENTRIES } from "./precision";

export * from "./types";

export const PILLAR_META: Record<ResearchPillar, { label: string; entries: PillarEntry[] }> = {
    learning: {
        label: "Learning",
        entries: LEARNING_ENTRIES,
    },
    "perception-vision": {
        label: "Perception & Vision",
        entries: PERCEPTION_VISION_ENTRIES,
    },
    "intelligent-systems": {
        label: "Intelligent Systems",
        entries: INTELLIGENT_SYSTEMS_ENTRIES,
    },
    precision: {
        label: "Precision",
        entries: PRECISION_ENTRIES,
    },
};