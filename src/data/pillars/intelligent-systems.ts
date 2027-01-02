import type { PillarEntry } from "./types";

export const INTELLIGENT_SYSTEMS_ENTRIES: PillarEntry[] = [
    {
        title: "Deep Learning based Smart Self-Driving Vehicle for Autonomous Navigation and Obstacle Avoidance",
        question: "",
        abstract: "My master's thesis proposes a hybrid autonomous driving and Advanced Driver Assistance System (ADAS) that employs an end-to-end Convolutional Neural Network (CNN) for lane keeping and obstacle avoidance while retaining the capability for human intervention. The system integrates CNN-based perception with SLAM, utilizing RGB cameras, LiDAR, and IMU sensors for real-time object detection, vehicle localization, and environmental mapping, particularly in GPS-denied environments. Furthermore, it introduces a Virtual-to-Real-World Driving framework that leverages Unity ML-Agents simulation data and image augmentation techniques to mitigate the simulation-to-real-world domain gap. The overall approach emphasizes safe autonomous navigation, driver assistance, human-in-the-loop control, real-time environmental perception, and simulation-based model training.",
        url: "/files/master_thesis_abdurrfayjie.pdf",
        video: ["/video/car-with-obstacle.mp4"],
        hash: ["CNN", "embedded", "sensor-fusion", "SLAM", "sim2real", "master_thesis"],
        types: ["Intelligent systems", "Learning"],
        read_label: "Read thesis",
        note: "Cite as: Fayjie, A.R., (2018). Master’s Thesis, KSNU, South Korea.",
        year: 2079
    },
    {
        bibKey: "FayjieDriverlessCar",
        question:
            "",
        abstract:
            "Presents an end-to-end autonomous driving solution based on Deep Q-Networks (DQN), a deep reinforcement learning approach, in a simulated urban environment. The system integrates RGB camera and LiDAR data through sensor fusion for enhanced environmental perception and decision-making. A real-world prototype was developed using an NVIDIA Jetson TX2 embedded GPU and the ROS for real-time processing and autonomous vehicle control.",
        doc_url: ["/files/driverless_car_abdurrfayjie.pdf"],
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
        doc_url: "https://onlinelibrary.wiley.com/doi/epdf/10.1155/2017/4683912",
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
        url: "files/on_ELM_abdurrfayjie.pdf"
    },
    {
        bibKey: "FayjieVoiceControl",
        question:
            "",
        abstract:
            "Proposes a novel neural network supervisory control technique for the classical PID controller using fast online sequential learning method called on-line sequential extreme learning machine (OS-ELM). This technique seeks to online tune the control input to improve the flight capabilities on-the-fly. The effectiveness of the proposed control algorithm comparing it with the conventional neural network based PID controller is demonstrated through realistic simulation using ROS-Gazebo framework.",
        figure: "/publication_figs/controller-elm.png",
        doc_url: "/files/voice_enabled_abdurrfayjie.pdf",
        hash: ["online_learning", "UAV", "ROS"],
        types: ["Intelligent systems", "Learning",],
        read_label: "Read paper",
    },
    {
        bibKey: "SabirCAIASSimulator",
        question:
            "",
        abstract:
            "The CAIAS Simulator, a Unity 3D-based simulation environment for autonomous vehicle research, featuring a virtual embedded vehicle, customizable driving tracks, obstacles, and configurable RGB camera, LiDAR, and depth camera sensors. The platform supports testing and evaluation of deep reinforcement learning (DRL), end-to-end learning, and other autonomous driving algorithms across different environments. Performance evaluation shows that success rates of 76–99% for end-to-end learning, and 66–95% for DRL across driving scenarios, including lane navigation, turning, braking, and obstacle avoidance. The simulator provides a controlled and adaptable environment for training, testing, and validating autonomous driving systems before real-world deployment.",
        figure: "/publication_figs/controller-elm.png",
        doc_url: "/files/CAIAS_sim_abdurrfayjie.pdf",
        hash: ["self_driving_car", "unity3D", "physics_engine_simulator"],
        types: ["Intelligent systems", "Learning",],
        read_label: "Read paper",
    },
];