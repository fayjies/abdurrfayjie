import type { PillarEntry } from "./types";

export const PERCEPTION_VISION_ENTRIES: PillarEntry[] = [
    {
        bibKey: "Borah2026",
        question:
            "Can diffusion models improve uncertainty estimation and reliability in medical image classification?",
        abstract:
            "Proposed diffusion-conditioned representation learning framework leverages multi-timestep feature extraction to capture diverse semantic representations and aleatoric uncertainty.It employs entropy-regularized training to improve predictive reliability, calibration, and robustness against input degradation and distribution shifts.Evaluated across five clinical datasets, the framework achieves AUC scores of 83.81 %, 97.45 %, 86.15 %, and 96.75 % on four datasets, demonstrating competitive classification performance and improved calibration measured through Expected Calibration Error(ECE).",
        figure: "https://media.springernature.com/full/springer-static/image/art%3A10.1186%2Fs13104-026-07858-8/MediaObjects/13104_2026_7858_Fig1_HTML.png",
        hash: ["classification", "representation_learning", "calibration", "diffusion_model", "uncertainty", "robustness"],
        read_label: "Read paper",
        tabs: ["medical-ai"],
        types: ["Perception", "Learning", "Precision"]
    },
    {
        bibKey: "Fayjie2026FALCON",
        question:
            "Can AI mimic how medical trainees acquire foundational knowledge and gradually specialize as clinicians, even with limited annotated data?",
        abstract: "FALCON, a cross-domain few-shot segmentation framework that processes 3D medical volumes as 2D slices to achieve precise anatomical and pathological segmentation. It leverages meta-learning on natural images, adversarial fine-tuning, and boundary-aware learning to adapt to patient-specific anatomical variations. Evaluated across four benchmarks, FALCON achieves the lowest Hausdorff Distance (HD) scores while maintaining competitive Dice Similarity Coefficient (DSC), using significantly fewer annotations, no data augmentation, and lower computational overhead.",
        figure: "https://arxiv.org/html/2601.01687v1/cdfss_med_ai.png",
        read_label: "Read paper",
        hash: ["segmentation", "few_shot_learning", "adversarial_learning", "transfer_learning", "cross_domain", "domain_adaptation", "CT", "MRI"],
        tabs: ["medical-ai"],
        types: ["Perception", "Learning"]
    },
    {
        bibKeys: ["Fayjie2025Railroad", "FayjieEI"],
        question:
            "Can few-shot learning enable railway monitoring systems to adapt to sensor noise, infrastructure changes, and geographical variations while maintaining reliable performance under distribution shifts?",
        abstract:
            "Proposed graph neural network-based few-shot learning framework addresses three types of distribution shifts in railway infrastructure monitoring systems: sensor noise, infrastructure changes, and geographical variations. Results demonstrate that few-shot learning outperforms conventional fine-tuning and maintains strong generalization under sensor noise, with only ~1% performance deviation. However, significant performance drops are observed under infrastructure and cross-geographical shifts, particularly for previously unseen infrastructure classes.",
        figure: "https://mdpi-res.com/sensors/sensors-25-01072/article_deploy/html/images/sensors-25-01072-g001-550.jpg",
        tabs: ["vision"],
        hash: ["segmentation", "few_shot_learning", "distribution_shift", "domain_shift", "graph_neural_network", "dataset"],
        read_label: ["Read paper", "Read paper"],
        types: ["Perception", "Learning"]
    },
    {
        bibKey: "Sabir2018Multi",
        question:
            "",
        abstract:
            "A single-camera-equipped UAV real-time multi-object detection and tracking system, enables aerial monitoring through both onboard embedded processing and a remote GPU-based ground station. Using the Single Shot MultiBox Detector (SSD), the system identifies and tracks multiple targets, including people, fire/flames, and cars. Outdoor experiments conducted at altitudes of 3–30 m demonstrated object detection at distances ranging from less than 1 m to 50 m. Results showed comparable detection performance between the onboard and ground-based systems, although the onboard device experienced an average tracking delay of 1.2 seconds, while the ground station offered faster processing and smoother tracking.",
        figure: "publication_figs/live_multi_detect.png",
        tabs: ["vision"],
        hash: ["object_detection", "object_tracking", "UAV", "multi-object", "fire_detection", "embedded"],
        read_label: ["Read paper"],
        types: ["Perception", "Learning"]
    },
    {
        bibKey: "feyjie2020semisupervisedfewshotlearningmedical",
        question:
            "Can few-shot model perfomance be improved with auxiliary tasks for medical image segmentation with unlabeled data?",
        abstract:
            "Introduced one of the early few-shot learning frameworks for medical images, combining episodic training with self-supervised surrogate tasks leverages unlabeled medical images. By incorporating an image-denoising task, the framework learns richer and more transferable feature representations, improving its ability to segment unseen medical images with minimal annotations. Evaluated on two skin lesion segmentation datasets, ISIC and PH², the proposed approach achieves a 6–7% improvement in the one-shot setting and a 3–4% improvement in the five-shot setting over conventional few-shot learning.",
        figure: "https://arxiv.org/html/2003.08462v2/Miccai_visualization.png",
        tabs: ["vision"],
        hash: ["representation_learning", "auxiliary_task", "self_supervised", "semi_supervised", "few_shot_learning", "segmentation"],
        read_label: ["Read paper"],
        types: ["Perception", "Learning"]
    },

];


