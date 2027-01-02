import type { PillarEntry } from "./types";

export const PRECISION_ENTRIES: PillarEntry[] = [
    {
        bibKey: "fayjie2024predictiveuncertaintyestimationdeep",
        question:
            "How can the clinical complexity of lung carcinoma—spanning diverse tumour subtypes, primary and secondary organ origins, and imaging modalities—be translated into an AI framework that accounts for distributional shifts and diagnostic uncertainty?",
        abstract:
            "This work formulates lung carcinoma classification around these clinically relevant variations, benchmarking Monte Carlo Dropout, Deep Ensembles, and Few-Shot Learning to evaluate predictive performance and uncertainty under changing data distributions. Using predictive entropy to quantify uncertainty, it investigates whether AI can identify unfamiliar or unreliable cases, providing a foundation for more robust and uncertainty-aware clinical decision support.",
        figure: "https://arxiv.org/html/2408.08432v1/data_distributions.png",
        tabs: ["reliability"],
        hash: ["classification", "uncertainty_estimation", "medical_ai", "lung_carcinoma", "distribution_shifts", "histopathology", "confidence-aware_deep_learning"],
        read_label: ["Read paper"],
        types: ["Precision"]
    },
];