/**
 * Modular Project Data
 * --------------------
 * Add new projects by appending an object to the PROJECTS array below.
 * Every field is rendered automatically into the Projects Grid and Detail Modal.
 */

window.PROJECTS = [
  {
    id: "portable-20c-freezer",
    number: "02",
    title: "Portable -20°C Medical Cold-Chain Freezer",
    subtitle: "IoT-Enabled DC BLDC R600a Vapor-Compression System (≤ 70 W)",
    category: "vapor-compression",
    categoryLabel: "Vapor-Compression · IoT",
    year: "2026",
    thumbnail: "assets/projects/project-2/00-freezer-cover.jpg",
    thumbnailAlt: "Portable -20°C Medical Cold-Chain Freezer enclosure with rotary HMI dial",
    summary:
      "An energy-efficient, compact portable refrigeration unit powered by a DC BLDC R600a compressor with a capillary–suction line heat exchanger, dual-battery backup, and IoT transit integrity monitoring.",
    highlights: [
      { label: "Refrigerant", value: "R600a (DC BLDC)" },
      { label: "Max Power", value: "≤ 70 W" },
      { label: "Evaporator Target", value: "-30°C to -40°C" },
      { label: "Power Backup", value: "Dual-Battery" }
    ],
    tags: [
      "DC BLDC Compressor",
      "R600a Cycle",
      "Capillary-Suction HX",
      "Dual-Battery Backup",
      "IoT Telemetry",
      "HMI Control"
    ],
    details: {
      background:
        "Medical cold-chain logistics and environmental sample preservation require reliable temperature control, uninterrupted power supply, and continuous monitoring during transportation. Conventional transport methods often face challenges in maintaining precise thermal conditions, power continuity, and real-time visibility of sensitive materials such as vaccines, blood, plasma, and environmental samples.",
      method:
        "A DC BLDC compressor-based R600a refrigeration cycle integrated with a capillary–suction line heat exchanger to enhance refrigeration efficiency and low-temperature performance. Designed with a maximum power consumption of 70 W, it incorporates primary and emergency battery supplies to ensure continuous operation during transportation. An IoT-enabled monitoring architecture continuously tracks storage temperature, battery status, refrigeration health, and transportation conditions—including vibration, physical impact, and accidental falls—while a local HMI provides real-time visualization, system control, and operational alerts.",
      results:
        "The developed system integrates an energy-efficient refrigeration arrangement, dual-battery backup, and intelligent monitoring features within a compact portable design, providing both local and remote visibility of refrigeration performance and sample integrity for vaccines, blood, plasma, and temperature-sensitive samples.",
      specs: [
        { key: "Compressor & Cycle", value: "DC BLDC Compressor, R600a Refrigerant" },
        { key: "Heat Exchanger", value: "Capillary–Suction Line Heat Exchanger" },
        { key: "Evaporator Operating Range", value: "-30°C to -40°C (for -20°C storage)" },
        { key: "Maximum Power Draw", value: "≤ 70 W" },
        { key: "Power Continuity", value: "Primary + Emergency Dual-Battery Supply" },
        { key: "Transit Sensors", value: "Storage Temp, Battery, Vibration, Impact & Fall Detection" },
        { key: "Monitoring & Control", value: "Local HMI Display + IoT Cloud Remote Access" }
      ]
    },
    media: [
      {
        type: "image",
        src: "assets/projects/project-2/00-freezer-cover.jpg",
        caption: "Assembled Prototype — Portable -20°C Medical Cold-Chain Freezer with ventilated compressor bay and rotary HMI."
      },
      {
        type: "image",
        src: "assets/projects/project-2/01-system-architecture.png",
        caption: "System Architecture — R600a refrigeration cycle, dual-battery continuity, and IoT monitoring pipeline."
      },
      {
        type: "image",
        src: "assets/projects/project-2/03-compressor-capillary-hx.jpg",
        caption: "Hardware Assembly — DC BLDC compressor, coiled capillary–suction line heat exchanger, filter-drier, and insulated evaporator."
      },
      {
        type: "image",
        src: "assets/projects/project-2/02-refrigeration-testbench.jpg",
        caption: "Charging & Vacuum Test Bench — Vacuum pump, manifold pressure gauge, digital refrigerant scale, R600a cylinder, and stainless steel evaporator."
      },
      {
        type: "video",
        src: "assets/projects/project-2/demo-system-1.mp4",
        poster: "assets/projects/project-2/demo-system-1-poster.jpg",
        caption: "System Demonstration Video 1 — Portable -20°C Freezer hardware and refrigeration testing."
      },
      {
        type: "video",
        src: "assets/projects/project-2/demo-system-2.mp4",
        poster: "assets/projects/project-2/demo-system-2-poster.jpg",
        caption: "System Demonstration Video 2 — Operational walkthrough and thermal performance test."
      }
    ]
  },
  {
    id: "portable-cold-box-vaccines",
    number: "01",
    title: "Portable Cold Box for Vaccines",
    subtitle: "Peltier Thermoelectric Cold-Chain Unit with Nextion HMI",
    category: "thermoelectric",
    categoryLabel: "Thermoelectric · Embedded HMI",
    year: "2026",
    thumbnail: "assets/projects/project-1/01-front-hmi-active.jpg",
    thumbnailAlt: "Portable Cold Box for Vaccines with active Nextion HMI touchscreen",
    summary:
      "A compact 14 kg thermoelectric vaccine carrier featuring a TEC1-12706 Peltier module, SS 304 inner chamber, glass wool insulation, and a Nextion touchscreen HMI with four power-optimized operating modes.",
    highlights: [
      { label: "Dimensions", value: "225 × 240 × 280 mm" },
      { label: "Weight", value: "14 kg" },
      { label: "Cooling Module", value: "TEC1-12706" },
      { label: "Power Modes", value: "Turbo / Eco / Auto / Manual" }
    ],
    tags: [
      "TEC1-12706 Peltier",
      "Nextion HMI",
      "DS18B20 & AHT10",
      "PWM Control",
      "SS 304 Enclosure",
      "12–14V DC / Vehicle"
    ],
    details: {
      background:
        "Developed at SRM Institute of Science and Technology to provide a rugged, vehicle-compatible portable cold box for vaccine transport. The system combines solid-state thermoelectric cooling with real-time digital telemetry and selectable power profiles.",
      method:
        "Constructed with a 1.2 mm SS 304 inner chamber and 1.2 mm powder-coated MS outer body separated by glass wool thermal insulation. Cooling is driven by a TEC1-12706 Peltier module mounted to a copper cold plate and finned heatsink, paired with triple 12 V DC exhaust fans. Temperature and humidity are monitored via DS18B20 and AHT10 sensors and displayed on a Nextion NX4827P043_11R HMI touchscreen.",
      results:
        "Supports four distinct operating modes—Turbo (300 W rapid pull-down), Eco (88 W steady-state maintenance), Auto (180 W low-noise/low-power ramp), and Manual (10–300 W independent PWM control for fan and TEC)—and operates from either a 480 W SMPS or a 12–14 V vehicle charging port.",
      specs: [
        { key: "Dimensions (H × W × L)", value: "225 × 240 × 280 mm" },
        { key: "Weight", value: "14 kg" },
        { key: "Body Construction", value: "Inner: SS (304) 1.2 mm · Outer: MS 1.2 mm (Powder Coated)" },
        { key: "Thermal Insulation", value: "Glass Wool" },
        { key: "Thermoelectric Module", value: "TEC1-12706 Peltier + Copper Cold Plate" },
        { key: "Sensors", value: "DS18B20 (Temperature) & AHT10 (Temp / Humidity)" },
        { key: "HMI Display", value: "Nextion NX4827P043_11R Touchscreen" },
        { key: "Power Input", value: "12–14 V DC, 40 A (480 W SMPS / Vehicle Charging Port)" },
        { key: "Operating Modes", value: "Turbo (300 W), Eco (88 W), Auto (180 W), Manual (10–300 W PWM)" }
      ]
    },
    media: [
      {
        type: "image",
        src: "assets/projects/project-1/01-front-hmi-active.jpg",
        caption: "Assembled Unit (Active) — Powder-coated enclosure with live Nextion HMI telemetry."
      },
      {
        type: "image",
        src: "assets/projects/project-1/03-hmi-telemetry.jpg",
        caption: "HMI Interface Close-Up — Real-time voltage, wattage, core temp, set temp, box temp, and humidity readout."
      },
      {
        type: "image",
        src: "assets/projects/project-1/04-interior-heatsink.jpg",
        caption: "Chamber Interior — SS 304 chamber showing frosted finned heatsink, sensor PCB, and circulation fan."
      },
      {
        type: "image",
        src: "assets/projects/project-1/05-cooling-electronics.jpg",
        caption: "Thermal & Control Bay — Triple 12 V cooling fans, heatsink assembly, and power/PWM control board."
      },
      {
        type: "image",
        src: "assets/projects/project-1/06-thermal-assembly.jpg",
        caption: "Sub-Assembly — Glass wool insulation layer, copper cold plate with thermal compound, and wiring harness."
      },
      {
        type: "image",
        src: "assets/projects/project-1/02-front-enclosure.jpg",
        caption: "Enclosure Front View — Latching lid, recessed HMI bezel, and heavy-duty mounting legs."
      },
      {
        type: "image",
        src: "assets/projects/project-1/07-specifications-sheet.jpg",
        caption: "Technical Specification & Operating Modes Summary Sheet."
      }
    ]
  },
  {
    id: "acoustic-levitation-robotics",
    number: "03",
    title: "Acoustic Levitation & Robotic Non-Contact Handling",
    subtitle: "40 kHz Ultrasonic Standing-Wave Levitator with Servo-Controlled Arm",
    category: "robotics-acoustics",
    categoryLabel: "Acoustics · Robotics",
    year: "2026",
    thumbnail: "assets/projects/project-3/01-levitation-robotic-arm.jpg",
    thumbnailAlt: "40 kHz ultrasonic transducer array levitating particles alongside servo robotic arm",
    summary:
      "A non-contact manipulation system using 40 kHz ultrasonic standing waves to suspend delicate objects in mid-air, paired with a servo-actuated robotic arm and joystick control interface.",
    highlights: [
      { label: "Frequency", value: "40 kHz Ultrasonic" },
      { label: "Transducer Array", value: "Single & Multi-Node" },
      { label: "Actuation", value: "Servo Robotic Arm" },
      { label: "Handling Mode", value: "Non-Contact" }
    ],
    tags: [
      "40 kHz Ultrasonic",
      "Acoustic Radiation Pressure",
      "Servo Robotic Arm",
      "Joystick Control",
      "Non-Contact Handling",
      "Custom Perfboard PCB"
    ],
    details: {
      background:
        "Handling delicate materials in laboratories, pharmaceuticals, biotechnology, and micro-manufacturing poses a significant risk of contamination or mechanical damage during physical contact. This project explores acoustic levitation—suspending objects in air using intense sound waves—to enable non-invasive robotic object handling.",
      method:
        "Built around 40 kHz ultrasonic transducer arrays driven by low-cost, accessible electronics to generate stable acoustic standing-wave nodes. The levitation stage is integrated with a multi-servo robotic arm and dual-joystick control console, enabling spatial positioning and non-contact manipulation of lightweight particles without mechanical gripping.",
      results:
        "Successfully demonstrated stable mid-air levitation of multiple particles across single and multi-transducer array configurations, validating contamination-free, non-contact manipulation for sensitive laboratory and medical handling concepts.",
      specs: [
        { key: "Operating Frequency", value: "40 kHz Ultrasonic Standing Waves" },
        { key: "Levitation Principle", value: "Acoustic Radiation Pressure Nodes" },
        { key: "Array Configurations", value: "Opposed & Multi-Transducer Array on Custom PCB" },
        { key: "Robotic Integration", value: "Multi-Servo Arm with Dual-Joystick Control Console" },
        { key: "Target Applications", value: "Lab Samples, Micro-Electronics, Drug Delivery & Bio-Handling" }
      ]
    },
    media: [
      {
        type: "image",
        src: "assets/projects/project-3/01-levitation-robotic-arm.jpg",
        caption: "Integrated System — 40 kHz ultrasonic array levitating two particles alongside the servo robotic arm and joystick console."
      },
      {
        type: "image",
        src: "assets/projects/project-3/02-transducer-array-pcb.jpg",
        caption: "Driver PCB & Transducer Array — Custom perfboard driver circuit powering opposed ultrasonic emitters."
      },
      {
        type: "image",
        src: "assets/projects/project-3/03-ultrasonic-nodes-closeup.jpg",
        caption: "Acoustic Node Close-Up — Particle suspended mid-air between 40 kHz ultrasonic transducers."
      },
      {
        type: "video",
        src: "assets/projects/project-3/demo-levitation-1.mp4",
        poster: "assets/projects/project-3/demo-levitation-1-poster.jpg",
        caption: "Demonstration Video 1 — Live acoustic levitation and standing-wave stability test."
      },
      {
        type: "video",
        src: "assets/projects/project-3/demo-levitation-2.mp4",
        poster: "assets/projects/project-3/demo-levitation-2-poster.jpg",
        caption: "Demonstration Video 2 — Multi-particle suspension in ultrasonic field."
      },
      {
        type: "video",
        src: "assets/projects/project-3/demo-levitation-3.mp4",
        poster: "assets/projects/project-3/demo-levitation-3-poster.jpg",
        caption: "Demonstration Video 3 — Robotic arm and levitation stage operation."
      },
      {
        type: "video",
        src: "assets/projects/project-3/demo-levitation-4.mp4",
        poster: "assets/projects/project-3/demo-levitation-4-poster.jpg",
        caption: "Demonstration Video 4 — Non-contact particle positioning test."
      }
    ]
  },
  {
    id: "boxsense-parcel-integrity",
    number: "04",
    title: "BoxSense — Real-Time Parcel Integrity & Safety Detection",
    subtitle: "BLE-Based Smart Transit Monitor with OTP Pre-Opening Verification",
    category: "iot-hardware",
    categoryLabel: "IoT · Smart Hardware",
    year: "2026",
    thumbnail: "assets/projects/project-4/01-boxsense-oled-front.jpg",
    thumbnailAlt: "BoxSense hardware prototype showing OLED telemetry readout of temperature and humidity",
    summary:
      "A compact, battery-powered BLE smart parcel monitor that logs fall/impact events, temperature, humidity, water exposure, and tampering during transit for OTP-verified inspection before breaking the seal.",
    highlights: [
      { label: "Connectivity", value: "Bluetooth Low Energy" },
      { label: "Security", value: "OTP Verification" },
      { label: "Battery Life", value: "Up to 30 Days" },
      { label: "Display", value: "On-Board OLED" }
    ],
    tags: [
      "Bluetooth Low Energy (BLE)",
      "OTP Authentication",
      "Impact & Fall Logging",
      "Temp & Humidity",
      "Tamper & Moisture Detection",
      "OLED Telemetry"
    ],
    details: {
      background:
        "In logistics and e-commerce, 5–8% of parcels are returned due to transit damage, tampering, or moisture exposure—typically discovered only after opening the box, causing disputes and reverse-logistics losses. BoxSense gives parcels a verifiable transit record before the seal is broken.",
      method:
        "Built as a lightweight, stacked dual-PCB hardware module with an on-board microcontroller, BLE wireless radio, OLED status display, environmental/motion/tamper sensors, and up to 30 days of battery backup. During transit, it continuously timestamps falls, impacts, temperature/humidity excursions, water exposure, and tampering attempts.",
      results:
        "Upon delivery, the authorized recipient authenticates via OTP over Bluetooth Low Energy to inspect timestamped transit logs on mobile before opening the package—enabling instant accept/reject decisions, reducing fraudulent claims, and improving accountability across the delivery chain.",
      specs: [
        { key: "Wireless Interface", value: "Bluetooth Low Energy (BLE) — No Wi-Fi Required" },
        { key: "Access Control", value: "OTP-Based Receiver Authentication" },
        { key: "Monitored Events", value: "Fall / Impact, Tampering, Temperature, Humidity & Water Exposure" },
        { key: "Local Readout", value: "On-Board OLED Display (Timestamp, Temp & Humidity)" },
        { key: "Power Autonomy", value: "Integrated LiPo Battery (Up to 30 Days Backup)" },
        { key: "Form Factor", value: "Lightweight Stacked Dual-PCB Module with USB Charging" }
      ]
    },
    media: [
      {
        type: "image",
        src: "assets/projects/project-4/01-boxsense-oled-front.jpg",
        caption: "Front View — Compact stacked hardware unit with live OLED readout (Temp 27.7°C, Humidity 76%)."
      },
      {
        type: "image",
        src: "assets/projects/project-4/02-boxsense-top-pcb.jpg",
        caption: "Top PCB Architecture — Microcontroller/BLE module, power switch, optical tamper sensor, and status LED."
      },
      {
        type: "image",
        src: "assets/projects/project-4/03-boxsense-side-stack.jpg",
        caption: "Side Profile — Dual-board stack, environmental sensor breakout, LiPo battery pack, and USB charging port."
      },
      {
        type: "image",
        src: "assets/projects/project-4/04-boxsense-overview.jpg",
        caption: "Assembled Prototype — Powered BoxSense unit ready for parcel integration."
      }
    ]
  },
  {
    id: "sih2025-smart-agriculture-hilly",
    number: "05",
    title: "AI-IoT Hybrid Smart Irrigation & Animal Intrusion System",
    subtitle: "Smart India Hackathon 2025 (SIH25062) — Team 404 FOUND",
    category: "iot-hardware",
    categoryLabel: "AI · IoT · Solar-Hybrid",
    year: "2025",
    thumbnail: "assets/projects/project-5/01-sih-bench-setup.jpg",
    thumbnailAlt: "Bench Integration — ESP32-WROOM-32UE node, power switching relays, battery pack, and live YOLO Python pipeline",
    summary:
      "A solar-hybrid AI-IoT agriculture system for hilly regions combining YOLO-based wildlife intrusion detection, Firebase cloud synchronization, automated non-lethal deterrents, and smart irrigation control.",
    highlights: [
      { label: "Problem ID", value: "SIH25062" },
      { label: "AI Vision", value: "YOLO Detection" },
      { label: "Power", value: "Solar-Hybrid AC↔DC" },
      { label: "Node Cost", value: "₹2k–₹5k / Node" }
    ],
    tags: [
      "YOLO Computer Vision",
      "ESP32 & Arduino Nodes",
      "Firebase Cloud Sync",
      "Solar-Hybrid Power",
      "Automated Deterrents",
      "Smart Irrigation"
    ],
    details: {
      background:
        "Built for Smart India Hackathon 2025 (SIH25062: Implementation of Smart Agriculture for Efficient Cultivation in Hilly Regions). Isolated hilly farms face severe crop loss from wildlife intrusion and inefficient manual irrigation.",
      method:
        "Uses low-cost CCTV streams processed centrally with YOLO deep learning models to identify wildlife species without requiring expensive GPUs at the farm edge. Field nodes built on ESP32, Raspberry Pi Pico, and Arduino with solar-hybrid auto AC↔battery switching synchronize detection results via Firebase and trigger non-lethal acoustic/light deterrents and irrigation relays.",
      results:
        "Delivers 24/7 automated monitoring and deterrent activation at ₹2k–₹5k per node, conserving water, reducing manual labour, and centralizing cloud telemetry for remote farm intervention and ecological research.",
      specs: [
        { key: "Hackathon & Theme", value: "SIH 2025 (SIH25062) — Agriculture, FoodTech & Rural Development" },
        { key: "AI Detection", value: "Centralized YOLO Deep Learning Wildlife Recognition" },
        { key: "Field Controllers", value: "ESP32, Raspberry Pi Pico & Arduino Sensor/Relay Nodes" },
        { key: "Power Architecture", value: "Solar Panel + Li-Ion Battery Pack with Auto AC↔Battery Switching" },
        { key: "Cloud & Telemetry", value: "Firebase Real-Time Sync + On-Board OLED Status" },
        { key: "Hardware Cost", value: "₹2,000 – ₹5,000 per Field Node" }
      ]
    },
    media: [
      {
        type: "image",
        src: "assets/projects/project-5/01-sih-bench-setup.jpg",
        caption: "Bench Integration — ESP32-WROOM-32UE node, power switching relays, battery pack, and live YOLO Python pipeline."
      },
      {
        type: "image",
        src: "assets/projects/project-5/02-solar-iot-nodes.jpg",
        caption: "Dual Field Nodes — Solar panel, Li-Ion battery pack, buck/boost converter, and dual-node wireless relay boards."
      },
      {
        type: "image",
        src: "assets/projects/project-5/03-controller-pcb-closeup.jpg",
        caption: "Controller PCB Close-Up — Raspberry Pi Pico, Arduino, OLED Wi-Fi status, relay stage, and 18650 battery management."
      },
      {
        type: "video",
        src: "assets/projects/project-5/demo-sih-1.mp4",
        poster: "assets/projects/project-5/demo-sih-1-poster.jpg",
        caption: "Demonstration Video 1 — AI wildlife detection and automated field deterrent activation."
      },
      {
        type: "video",
        src: "assets/projects/project-5/demo-sih-2.mp4",
        poster: "assets/projects/project-5/demo-sih-2-poster.jpg",
        caption: "Demonstration Video 2 — Solar-hybrid node switching and smart irrigation relay test."
      }
    ]
  },
  {
    id: "nexsys-smart-control-apk",
    number: "06",
    title: "NexSys — Smart Home & Water Pump Control System",
    subtitle: "Wall-Mounted Relay Panel, PTZ Camera & Interactive Android App (APK)",
    category: "iot-hardware",
    categoryLabel: "Android APK · Smart Hardware",
    year: "2026",
    thumbnail: "assets/projects/project-6/01-smart-pump-hardware-panel.jpg",
    thumbnailAlt: "Wall-mounted NexSys smart relay panel, water pump, and PTZ camera installation",
    summary:
      "A complete hardware-to-mobile control system pairing a wall-mounted smart relay panel, water pump automation, and PTZ camera with the custom NexSys Android application—runnable live in your browser below.",
    highlights: [
      { label: "Mobile App", value: "NexSys APK (Live)" },
      { label: "Load Control", value: "Water Pump + Relays" },
      { label: "Protection", value: "MCB + Conduit Panel" },
      { label: "Monitoring", value: "PTZ Camera + LEDs" }
    ],
    tags: [
      "NexSys Android APK",
      "Smart Pump Automation",
      "Relay Control Panel",
      "PTZ Camera Integration",
      "MCB Protection",
      "Mobile WebView App"
    ],
    details: {
      background:
        "Designed as an integrated residential utility and pump automation system combining rugged wall-mounted electrical switchgear with a dedicated Android mobile controller.",
      method:
        "The hardware installation routes power and sensor lines through sealed conduit into a weather-protected relay enclosure with MCB circuit protection, 8-channel status indicator LEDs, direct water pump actuation, and an adjacent PTZ camera. The companion Android application (app-debug.apk) provides unified mobile control.",
      results:
        "Delivered a complete end-to-end physical installation and working Android APK. You can interact directly with the extracted NexSys app interface inside the live mobile emulator on this page or download the APK.",
      specs: [
        { key: "Android Application", value: "NexSys — Home Control (app-debug.apk, Interactive Demo Embedded)" },
        { key: "Controlled Load", value: "Electric Water Pump & Multi-Channel Relay Outputs" },
        { key: "Electrical Panel", value: "Weather-Protected Enclosure, Dual MCB, 8-LED Channel Indicators" },
        { key: "Visual Monitoring", value: "Wall-Mounted PTZ Dome Camera" },
        { key: "Wiring & Conduit", value: "Armored Flexible Conduit & Modular Junction Boxes" }
      ]
    },
    media: [
      {
        type: "app",
        src: "assets/projects/project-6/app/index.html",
        apkDownload: "assets/projects/project-6/app-debug.apk",
        appTitle: "NexSys — Home Control",
        appNote: "Interactive Android APK interface extracted from app-debug.apk. Tap buttons, switches, and tabs directly inside the phone frame.",
        caption: "Interactive Android APK Demo — NexSys Home Control running live in the browser."
      },
      {
        type: "image",
        src: "assets/projects/project-6/01-smart-pump-hardware-panel.jpg",
        caption: "Physical Installation — Smart relay control enclosure, MCB breaker, water pump, and PTZ camera."
      }
    ]
  },
  {
    id: "wearable-fog-forecaster-defog",
    number: "07",
    title: "Wearable FoG Forecaster & De-FoG Unit (GaitSense)",
    subtitle: "EMG + IMU Wearable Capsules, 97.53% ANN Classifier & Vibration Cueing Insole",
    category: "biomedical-ml",
    categoryLabel: "Biomedical · Embedded ML",
    year: "2026",
    thumbnail: "assets/projects/project-7/01-gaitsense-capsule-open.jpg",
    thumbnailAlt: "GaitSense wearable EMG and IMU capsule built with Seeed XIAO nRF52840 Sense and BioAmp EXG Pill",
    summary:
      "A non-invasive wearable system for Parkinson's Freezing of Gait (FoG) combining 15–16 g EMG+IMU GaitSense capsules, a 5-layer ANN trained on the UCI Daphnet dataset (97.53% validation accuracy), a 60–120 Hz vibration-cueing shoe sole unit, and the FogPred Android app.",
    highlights: [
      { label: "Capsule Weight", value: "15–16 g" },
      { label: "ML Val Accuracy", value: "97.53% (ANN)" },
      { label: "Cueing Frequency", value: "60–120 Hz Vib." },
      { label: "Wireless Link", value: "BLE (nRF52840)" }
    ],
    tags: [
      "Seeed XIAO nRF52840 Sense",
      "BioAmp EXG Pill (EMG)",
      "5-Layer ANN (97.53%)",
      "UCI Daphnet Dataset",
      "60–120 Hz Vibration Insole",
      "FogPred Android App"
    ],
    details: {
      background:
        "Freezing of Gait (FoG) is a disabling symptom of Parkinson's disease where patients experience a sudden inability to step forward despite intending to walk, causing frequent falls. Existing interventions like physiotherapy or surgery are uncomfortable or impractical for daily life. This project delivers a non-invasive, portable, real-time detection and cueing system.",
      method:
        "Leg-mounted GaitSense capsules (15–16 g each) pair a BioAmp EXG Pill (EMG muscle effort) with a Seeed XIAO nRF52840 Sense (on-board IMU + BLE) and a 3.7 V Li-Po battery. Streamed gait features are classified by a 5-layer Feedforward ANN (256→128→64→32→3 Softmax) trained on 72,561 samples from the UCI Daphnet FoG dataset into Not Experiment, No Freeze, or Freeze. After rejecting TENS electrical stimulation due to patient pain, the Shoe Sole Unit (43–45 g, XIAO nRF52840 + LIS3DH + DRV8833 + ERM coin motors) delivers 60–120 Hz rhythmic vibration cues to the metatarsal, medial arch, heel, and lateral arch while the FogPred app logs events and guides the patient.",
      results:
        "The ANN achieved 98.23% training accuracy and 97.53% validation accuracy over 20 epochs with minimal overfitting. Both the GaitSense wearable hardware and non-invasive vibration cueing unit are built and tested in preparation for clinical validation at SRM Medical College Hospital and Research Center.",
      specs: [
        { key: "GaitSense Capsule", value: "Seeed XIAO nRF52840 Sense (IMU+BLE), BioAmp EXG Pill (EMG), 3.7 V 100–200 mAh Li-Po (15–16 g)" },
        { key: "ML Model & Dataset", value: "5-Layer ANN (10→256→128→64→32→3) on UCI Daphnet (72,561 × 11)" },
        { key: "Model Performance", value: "98.23% Training Accuracy · 97.53% Validation Accuracy (20 Epochs)" },
        { key: "Shoe Sole De-FoG Unit", value: "XIAO nRF52840, LIS3DH, DRV8833 Driver, 3–4 ERM Motors, 3.7 V 800–1000 mAh Li-Po (43–45 g)" },
        { key: "Intervention Modality", value: "60–120 Hz Non-Invasive Rhythmic Vibration (Replaced TENS)" },
        { key: "Mobile Companion", value: "FogPred Android App — Real-Time Alerts, Calming Guidance & FoG Logs" }
      ]
    },
    media: [
      {
        type: "image",
        src: "assets/projects/project-7/01-gaitsense-capsule-open.jpg",
        caption: "GaitSense Capsule (Open) — Seeed XIAO nRF52840 Sense, BioAmp EXG Pill, electrode connector, and slide switch."
      },
      {
        type: "image",
        src: "assets/projects/project-7/05-cad-capsule-3d.png",
        caption: "3D CAD Model — GaitSense wearable capsule housing (exploded, top, side, and front enclosure views)."
      },
      {
        type: "image",
        src: "assets/projects/project-7/07-cad-shoesole-3d.png",
        caption: "Shoe Sole De-FoG 3D CAD — Embedded ERM vibration motors, DRV8833 driver, and routing across foot cue points."
      },
      {
        type: "image",
        src: "assets/projects/project-7/06-cad-capsule-wireframe.png",
        caption: "Capsule Wireframe & Strap — Mechanical assembly and leg-mount electrode band geometry."
      },
      {
        type: "image",
        src: "assets/projects/project-7/08-emg-gyro-waveforms.png",
        caption: "Live Sensor Waveforms — Raw gyro, gyro feature plot, EMG muscle contraction peaks, and binary FoG detection flag."
      },
      {
        type: "image",
        src: "assets/projects/project-7/09-ann-accuracy-curve.png",
        caption: "ANN Model Training — 98.23% training accuracy & 97.53% validation accuracy across 20 epochs on UCI Daphnet."
      },
      {
        type: "image",
        src: "assets/projects/project-7/10-fogpred-dashboard.png",
        caption: "FogPred App Dashboard — Real-time gait status, severity score (75/100), episode counts, and live EMG/IMU streams."
      },
      {
        type: "image",
        src: "assets/projects/project-7/11-fogpred-analytics.png",
        caption: "FogPred Progress & Analytics — 7-day FoG trend tracking for clinicians and caregivers."
      },
      {
        type: "image",
        src: "assets/projects/project-7/02-gaitsense-pcb-battery.jpg",
        caption: "Internal Breakdown — 3.7 V Li-Po cell and BioAmp EXG Pill SMD analog front-end PCB inside the capsule housing."
      },
      {
        type: "image",
        src: "assets/projects/project-7/03-gaitsense-assembled.jpg",
        caption: "Sealed Wearable Capsule — Compact 15–16 g enclosure with external mode/power switch."
      },
      {
        type: "image",
        src: "assets/projects/project-7/04-gaitsense-xiao-closeup.jpg",
        caption: "Microcontroller & Sensor Stack — USB-C interface, BLE SoC, and electrode wiring."
      },
      {
        type: "video",
        src: "assets/projects/project-7/demo-fog-1.mp4",
        poster: "assets/projects/project-7/demo-fog-1-poster.jpg",
        caption: "Demonstration Video 1 — GaitSense wearable capsule and live EMG/IMU signal acquisition."
      },
      {
        type: "video",
        src: "assets/projects/project-7/demo-fog-2.mp4",
        poster: "assets/projects/project-7/demo-fog-2-poster.jpg",
        caption: "Demonstration Video 2 — Freezing of Gait (FoG) detection and intervention cueing test."
      },
      {
        type: "video",
        src: "assets/projects/project-7/demo-fog-3.mp4",
        poster: "assets/projects/project-7/demo-fog-3-poster.jpg",
        caption: "Demonstration Video 3 — Hardware response and wearable unit operation."
      },
      {
        type: "video",
        src: "assets/projects/project-7/demo-fog-4.mp4",
        poster: "assets/projects/project-7/demo-fog-4-poster.jpg",
        caption: "Demonstration Video 4 — System walkthrough and real-time gait state monitoring."
      }
    ],
    interactiveWidget: "fog-simulator"
  }
];
