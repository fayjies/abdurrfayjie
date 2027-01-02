import type { PillarEntry } from "./types";

export const PERCEPTION_VISION_ENTRIES: PillarEntry[] = [
    {
        title: "Few-Shot Learning under Distributional Shifts: From Static Benchmarks to Real-World Applications",
        question:
            "",
        abstract:
            "This dissertation investigates the potential of few-shot learning (FSL) to enable reliable AI generalization and rapid adaptation to novel tasks under distributional shifts, particularly in data-scarce, real-world applications. Despite advances in deep learning, existing models often struggle with unfamiliar conditions and require large annotated datasets for adaptation. By exploring FSL’s capabilities and limitations in cross-domain generalization, benchmark reliability, and predictive uncertainty, this research aims to bridge the gap between FSL’s theoretical promise and its practical deployment, reducing data and computational requirements while improving the robustness and accessibility of AI systems.",
        figure: "files/phd_dissertation.png",
        hash: ["phd_dissertation", "classification", "semantic_segmentation", "point_cloud", "CT", "MRI", "histopathology", "few_shot_learning", "valorization", "smaller_models"],
        read_label: "Read dissertation",
        url: "files/PhD_thesis_AbdurRFayjie.pdf",
        tabs: ["vision", "medical-ai"],
        types: ["Perception", "Learning", "Precision"],
        year: 2080,
        month: "April",
    },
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
        types: ["Perception", "Learning"],
        doc_url: "https://arxiv.org/pdf/2601.01687"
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
        bibKey: "FocDepthFormer",
        question: "",
        abstract: "Developed FocDepthFormer, a Transformer-based network for depth estimation from variable-length focal image stacks, combining self-attention, LSTM-based feature aggregation, and a multi-scale CNN encoder. On the DDFF 12-Scene benchmark, it achieves RMSE of 0.0196, Log RMSE of 0.197, AbsRel of 0.161, and 79.06% threshold accuracy (δ < 1.25). On the unseen LightField4D dataset, it achieves 58.90% threshold accuracy and the lowest bumpiness score (1.54) among compared methods, demonstrating promising cross-dataset generalization. It processes a 10-image focal stack in approximately 15 ms.",
        figure: "https://media.springernature.com/full/springer-static/image/art%3A10.1186%2Fs13104-026-07858-8/MediaObjects/13104_2026_7858_Fig1_HTML.png",
        hash: ["transformer", "lstm", "multi_scale", "depth_estimation"],
        read_label: ["Read paper"],
        tabs: ["vision"],
        types: ["Perception", "Learning"],
        url: "https://arxiv.org/pdf/2310.11178",
        code_url: "https://github.com/fayjies/AttentionFocalStack"
    },
    {
        bibKey: "BelHouse3D",
        question: "",
        abstract: "Introduced BelHouse3D, a synthetic 3D point cloud dataset for indoor scene semantic segmentation, designed to address the scarcity of realistic 3D benchmarking datasets. Constructed using real-world references from 32 houses in Belgium, the dataset captures realistic indoor environments while incorporating occlusion-based test scenarios to evaluate model robustness under out-of-distribution (OOD) conditions. The study benchmarks popular point-based semantic segmentation methods under these challenging settings, providing insights into their generalization capabilities beyond the conventional IID assumption and supporting the development of more robust and generalizable 3D vision models.",
        figure: "https://github.com/fayjies/BelHouse3D/raw/main/docs/figs/teaser.png",
        hash: ["dataset", "indoor", "3d", "point_cloud", "semantic_segmentation", "out_of_distribution", "generalization", "data_generation"],
        read_label: ["Read paper"],
        tabs: ["vision"],
        code_url: "https://github.com/fayjies/BelHouse3D",
        types: ["Perception", "Learning"],
        url: "https://arxiv.org/pdf/2411.13251",
        tabs: "data",

        datasets: [
            { label: "Data", url: "https://iiw.kuleuven.be/onderzoek/eavise/datasets" },
        ],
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
        types: ["Perception", "Learning"],
        url: "https://arxiv.org/pdf/2003.08462",
        code_url: "https://github.com/fayjies/FSMS-Surrogate"
    },
    {
        bibKey: "RezaTextureBias",
        question: "Can reducing texture bias help CNNs generalize better in few - shot semantic segmentation?",
        abstract: "Introduced DoG-LSTM, a few-shot semantic segmentation framework that promotes shape-aware representations using multi-scale Difference of Gaussians(DoG) and bidirectional convolutional LSTM feature fusion.Evaluated using mean Intersection over Union (mIoU), it achieves 80.8 % (1-shot) and 83.4 % (5-shot) on FSS-1000, and 58.0 % (1-shot) and 60.6 % (5-shot) on PASCAL-5i, demonstrating effective segmentation of unseen classes with limited annotations.",
        figure: "https://arxiv.org/html/2003.04052v3/Figures_Arxiv/Figure3_pascal_vis.png",
        hash: ["lstm", "multi_scale", "few_shot_learning", "semantic_segmentation", "bias"],
        read_label: ["Read paper"],
        tabs: ["vision"],
        types: ["Perception", "Learning"],
        url: "https://arxiv.org/pdf/2003.04052",
        code_url: "https://github.com/fayjies/fewshot-segmentation"
    },
    {
        title: "Infrabel-5 Railroad Segmentation Dataset",
        question: "",
        abstract: "Introduced Infrabel-5 RS Datasetnfrabel-5 Railroad Segmentation Dataset: The Infrabel-5 dataset comprises 3D LiDAR point clouds collected across eight railway tracks in different cities in Belgium, with approximately 8 million raw points per track. The data were captured using a Z+F 9012 Mobile Mapping System (MMS) and represent each point through its spatial coordinates (\(x,y,z\)). Following statistical outlier removal and manual annotation, the dataset contains approximately 4 million points per track, labelled into five infrastructure and environmental classes: cables, support devices (cable holders), poles, vegetation, and ground, while remaining points are categorized as clutter. The dataset reflects the class imbalance and geometric complexity of real-world railway environments. Notably, it contains no RGB information, making it a LiDAR-only benchmark for 3D semantic segmentation.",
        figure: "/publication_figs/infrabel_5_dataset.png",
        hash: ["dataset", "3D", "railway", "point_cloud", "semantic_segmentation"],
        tabs: ["vision", "data"],
        types: ["Perception"],
        datasets: [
            { label: "Data", url: "files/infrabel_5.txt" },
        ],
    },

];




