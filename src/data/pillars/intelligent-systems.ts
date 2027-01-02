import type { PillarEntry } from "./types";

export const INTELLIGENT_SYSTEMS_ENTRIES: PillarEntry[] = [
    {
        title: "Deep Learning based Smart Self-Driving Vehicle for Autonomous Navigation and Obstacle Avoidance",
        question: "",
        abstract: "My master's thesis proposes a hybrid autonomous driving and Advanced Driver Assistance System (ADAS) that employs an end-to-end Convolutional Neural Network (CNN) for lane keeping and obstacle avoidance while retaining the capability for human intervention. The system integrates CNN-based perception with SLAM, utilizing RGB cameras, LiDAR, and IMU sensors for real-time object detection, vehicle localization, and environmental mapping, particularly in GPS-denied environments. Furthermore, it introduces a Virtual-to-Real-World Driving framework that leverages Unity ML-Agents simulation data and image augmentation techniques to mitigate the simulation-to-real-world domain gap. The overall approach emphasizes safe autonomous navigation, driver assistance, human-in-the-loop control, real-time environmental perception, and simulation-based model training.",
        url: "/files/master_thesis_abdurrfayjie.pdf",
        figure: "/publication_figs/driverlesscar.gif",
        hash: ["CNN", "embedded", "sensor-fusion", "SLAM", "sim2real", "master_thesis"],
        types: ["Intelligent systems", "Learning"],
        read_label: "Read thesis",
        note: "Cite as: Fayjie, A.R., (2018). Master’s Thesis, KSNU, South Korea."

    },
    {
        bibKey: "FayjieDriverlessCar",
        question:
            "",
        abstract:
            "Presents an end-to-end autonomous driving solution based on Deep Q-Networks (DQN), a deep reinforcement learning approach, in a simulated urban environment. The system integrates RGB camera and LiDAR data through sensor fusion for enhanced environmental perception and decision-making. A real-world prototype was developed using an NVIDIA Jetson TX2 embedded GPU and the ROS for real-time processing and autonomous vehicle control.",
        // url: "https://example.com/project-page",
        figure: "/publication_figs/driverlesscar.gif",
        hash: ["reinforcement_learning", "embedded", "sensor-fusion", "sim2real"],
        types: ["Intelligent systems", "Learning"],
        read_label: "Read paper",
    },
    {
        bibKey: "Doukhi2017",
        question:
            "",
        abstract:
            "Presents the mathematical modelling of a quadrotor UAV and a robust fuzzy logic-based self-tuning PID controller for heading and position trajectory tracking. The controller adaptively adjusts its gains to handle external disturbances, payload variations, and system uncertainties, improving flight stability and tracking performance. Its effectiveness is validated through ROS-Gazebo simulations and real-time experiments using an AR.Drone 2.0 testbed.",
        figure: "/publication_figs/int_drone.png",
        hash: ["fuzzy_logic", "distribution_shift", "uncertainty_estimation", "pid", "ROS"],
        //url: "https://example.com/project-page",
        types: ["Intelligent systems", "Precision",],
        tabs: ["reliability"],
        read_label: "Read paper",
    },
    {
        bibKey: "DoukhiELM",
        question:
            "",
        abstract:
            "Proposes a novel neural network supervisory control technique for the classical PID controller using fast online sequential learning method called on-line sequential extreme learning machine (OS-ELM). This technique seeks to online tune the control input to improve the flight capabilities on-the-fly. The effectiveness of the proposed control algorithm comparing it with the conventional neural network based PID controller is demonstrated through realistic simulation using ROS-Gazebo framework.",
        figure: "/publication_figs/controller-elm.png",
        hash: ["online_learning", "UAV", "ROS"],
        types: ["Intelligent systems", "Learning",],
        read_label: "Read paper",
    },
];