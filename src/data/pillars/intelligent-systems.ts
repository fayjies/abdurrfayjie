import type { PillarEntry } from "./types";

export const INTELLIGENT_SYSTEMS_ENTRIES: PillarEntry[] = [
    {
        bibKey: "FayjieDriverlessCar",
        question:
            "",
        abstract:
            "presents an end-to-end autonomous driving solution based on Deep Q-Networks (DQN), a deep reinforcement learning approach, in a simulated urban environment. The system integrates RGB camera and LiDAR data through sensor fusion for enhanced environmental perception and decision-making. A real-world prototype was developed using an NVIDIA Jetson TX2 embedded GPU and the ROS for real-time processing and autonomous vehicle control.",
        // url: "https://example.com/project-page",
        figure: "/publication_figs/driverlesscar.gif",
        hash: ["deep_learning", "reinforcement_learning", "embedded", "sensor-fusion", "self-driving"]
    },
    {
        bibKey: "Doukhi2017",
        question:
            "",
        abstract:
            "presents the mathematical model of a quadrotor unmanned aerial vehicle (UAV) and the design of robust self-tuning PID controller based on fuzzy logic. The proposed controller is applied to the inner and outer loop for heading and position trajectory tracking control to handle the external disturbances caused by the variation in the payload weight during the flight period. The results of the numerical simulation using gazebo physics engine simulator and real-time experiment using AR drone 2.0 test bed demonstrate the effectiveness of the proposed intelligent control strategy.",
        figure: "/publication_figs/int_drone.png",
        hash: ["fuzzy_logic", "distribution_shift", "uncertainty_estimation", "PID"],
        //url: "https://example.com/project-page",
    },
    {
        bibKey: "DoukhiELM",
        question:
            "",
        abstract:
            "proposes a novel neural network supervisory control technique for the classical PID controller using fast online sequential learning method called on-line sequential extreme learning machine (OS-ELM). This technique seeks to online tune the control input to improve the flight capabilities on-the-fly. The effectiveness of the proposed control algorithm comparing it with the conventional neural network based PID controller is demonstrated through realistic simulation using ROS-Gazebo framework.",
        figure: "/publication_figs/controller-elm.png",
        hash: ["online_learning", "PID", "UAV"]
    },
];