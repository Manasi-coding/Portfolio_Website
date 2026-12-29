export const GALLERY_ITEMS = [
  {
    "id": "cross-lender",
    "title": "Cross-Lender Private Credit Valuation Monitor",
    "date": "November 2026",
    "hover": "Identifies overlapping private loans across lenders and detects discrepancies in reported valuations.",
    "points": [
      "Built a SEC filing ingestion pipeline processing **2,127 holdings across 3 BDCs**, standardising borrower, facility and fair-value data.",
      "Developed cross-lender entity matching workflows, reducing **1,479,716 possible comparisons to 313 candidate pairs**."
    ],
    "results": "Achieved a **99.9788% reduction** in candidate comparisons; evaluated 60 held-out cases with **55 correct automatic matches (91.7% conservative precision)**. Identified **93 facilities, 85 borrowers and 12 flagged cases**.",
    "stack": [
      "Python",
      "PostgreSQL",
      "Node.js",
      "Express.js",
      "React",
      "Docker",
      "Tailwind CSS"
    ],
    "github": "https://github.com/Manasi-coding/cross-lender-monitor",
    "deploymentPending": true
  },
  {
    "id": "divroute-fl",
    "title": "DivRoute-FL",
    "date": "Present",
    "hover": "A communication-efficient federated learning framework using divergence-based client routing and adaptive gradient compression.",
    "points": [
      "Designed a federated learning algorithm that assigns distributed clients different compression levels based on model-update divergence.",
      "Implemented **Top-K gradient sparsification, error feedback and client-specific routing** to reduce communication overhead."
    ],
    "results": "Reported **59% lower client upload than FedAvg**, with a **0.5 percentage-point accuracy drop** in the corresponding comparison. A separate five-seed CIFAR-10 experiment recorded **63.61% mean accuracy against FedAvg's 66.10%**. CIFAR-100 ResNet-18 reached **54.15% accuracy over 300 rounds**.",
    "stack": [
      "Python",
      "PyTorch",
      "NumPy",
      "Federated Learning",
      "CIFAR-10",
      "CIFAR-100",
      "ResNet-18"
    ],
    "github": "https://github.com/Manasi-coding/Divroute-FL",
    "deploymentPending": true
  },
  {
    "id": "edusign",
    "title": "EduSign",
    "hover": "A bidirectional sign language translation platform designed for accessible communication in higher education.",
    "points": [
      "Developed a sign language translation system supporting **continuous sign recognition and speech-to-sign translation**.",
      "Incorporated academic vocabulary support, confidence-based clarification and collaborative vocabulary propagation."
    ],
    "results": "Integrated continuous recognition, multi-speaker support and confidence-aware translation into a unified academic communication platform.",
    "stack": [
      "Python",
      "PyTorch",
      "MediaPipe",
      "Deep Learning",
      "Speech Recognition",
      "Natural Language Processing"
    ],
    "github": "https://github.com/IPD-34/EduSign",
    "deploymentPending": true
  },
  {
    "id": "svkm-educonnect",
    "title": "SVKM EduConnect",
    "date": "February 2026 – September 2026",
    "hover": "A multi-tenant educational platform connecting students, parents, teachers and administrators through centralised workflows.",
    "points": [
      "Architected a multi-tenant backend supporting **4 user roles** with role-based access control.",
      "Developed **20+ API endpoints** for messaging, logging and administrative workflows, alongside asynchronous notification dispatch."
    ],
    "results": "Replaced **5–10 second polling intervals** with Socket.IO, reducing notification latency to approximately **10–50 ms**.",
    "stack": [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.IO"
    ],
    "portal": "https://sandbox-portal.svkm.ac.in:8091/#/auth"
  },
  {
    "id": "svkm-aic",
    "title": "SVKM Atal Incubation Centre (SVKM AIC)",
    "hover": "A digital platform presenting SVKM AIC's startup incubation ecosystem, programmes and initiatives.",
    "points": [
      "Developed a digital platform showcasing the incubation centre, its programmes and startup ecosystem.",
      "Structured information around incubation activities and initiatives to improve accessibility and visibility."
    ],
    "results": "Established a centralised digital presence for SVKM AIC and its incubation activities.",
    "stack": [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.IO"
    ]
  }
];

export const EXPERIENCE = [
  {
    "id": "vjti-intern",
    "title": "AI Intern",
    "organisation": "COE-AI Lab, VJTI",
    "date": "June 2026 – August 2026",
    "hover": "Developed DF-Vision at COE-AI Lab, VJTI to predict robotic grasp failures.",
    "points": [
      "Developed **DF-Vision**, a dual-signal robotic perception framework combining Calibration Gap and Physical Relation Graph (PRG) edge error to predict potential grasp failures.",
      "Integrated **YOLOv8 object detection, RGB-D perception, TSDF-based visibility analysis and boundary-aware depth processing** into a robotic manipulation pipeline.",
      "Implemented a **conformal safety gate** to defer low-confidence grasp attempts, alongside voice-based interaction and grounded explanations."
    ],
    "results": "Validated the depth-to-point-cloud pipeline across **6 Gazebo simulation worlds**, with feature-level verification against ground-truth data and live camera frames.",
    "stack": [
      "Python",
      "ROS 2 Humble",
      "PyTorch",
      "YOLOv8",
      "OpenCV",
      "Open3D",
      "Depth Anything V2",
      "Gazebo Harmonic",
      "Whisper"
    ],
    "github": "https://github.com/DF-Vision/DF-Vision",
    "deploymentPending": true
  },
  {
    "id": "backend-role",
    "title": "Backend Developer",
    "organisation": "SVKM EduConnect",
    "date": "February 2026 – September 2026",
    "points": [
      "Architected a multi-tenant RBAC backend supporting **4 user categories**: Students, Parents, Teachers and Administrators.",
      "Developed **20+ production API endpoints** for messaging, logging and administrative workflows.",
      "Implemented Socket.IO-based real-time notifications and asynchronous dispatch, replacing conventional short polling."
    ],
    "results": "Reduced notification latency from **5–10 seconds to 10–50 milliseconds**, while eliminating redundant polling requests.",
    "stack": [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.IO"
    ],
    "art": "svkm-educonnect"
  },
  {
    "id": "mentor-role",
    "title": "Full-Stack Mentor",
    "organisation": "DJS Unicode",
    "date": "June 2026 – Present",
    "points": [
      "Mentor approximately **60 students** in full-stack development through structured technical guidance.",
      "Guide students through frontend and backend implementation, web application development and debugging.",
      "Conduct code reviews and support project development, helping students understand application architecture and development practices."
    ],
    "stack": [
      "Full-Stack Development",
      "JavaScript",
      "React",
      "Node.js",
      "Express.js",
      "Backend Development"
    ],
    "art": "experience",
    "stackLabel": "Focus Areas"
  }
];

export const STACK = {
  Languages: ['Python', 'Java', 'SQL', 'JavaScript', 'C'],
  'ML & Robotics': ['PyTorch', 'Scikit-learn', 'OpenCV', 'YOLOv8', 'ROS 2 Humble', 'Open3D', 'MediaPipe', 'Whisper'],
  'Backend & Databases': ['Node.js', 'Express.js', 'REST APIs', 'PostgreSQL', 'MongoDB', 'Socket.IO'],
  Frontend: ['React', 'Tailwind CSS'],
  'CS Fundamentals': ['Data Structures and Algorithms', 'Object-Oriented Programming'],
  Tools: ['Git', 'Docker', 'Docker Compose', 'Spec-Driven Development', 'Agentic Workflows'],
};

export const CREDENTIALS = [
  {
    id: 'certificate-1',
    title: 'Mastering Neural Networks and Model Regularisation',
    issuer: 'Johns Hopkins University',
    date: 'August 2026',
    outcomes: 'Developed an understanding of neural network architectures, backpropagation, model optimisation and regularisation techniques to improve generalisation and prevent overfitting.',
    credentialId: 'T8I232YIDLWF',
    verification: 'https://www.coursera.org/account/accomplishments/verify/T8I232YIDLWF',
  },
  {
    id: 'certificate-2',
    title: 'Introduction to Large Language Models',
    issuer: 'NPTEL',
    date: 'April 2026',
    outcomes: 'Explored the foundations of Large Language Models, including Transformer architectures, pre-training, fine-tuning, prompt engineering, model alignment and responsible AI.',
    verification: 'https://drive.google.com/file/d/1s7J274TW2Sg2uQDo4BbAT6xD_2jIZPn1/view?usp=sharing',
  },
];

export const CONTACT = {
  email: 'manasimvs11@gmail.com',
  github: 'https://github.com/Manasi-coding',
  linkedin: 'https://www.linkedin.com/in/manasi-sawant-a1835b334/',
};

export const RESUME_URL = 'https://drive.google.com/file/d/12zFlzUAMDeAH4OfTZhQ2ht5fpgMLnPXr/view?usp=sharing';

export const BIO = {
  name: 'Manasi Sawant',
  college: 'Dwarkadas J. Sanghvi College of Engineering',
  cgpi: '9.58/10',
};
