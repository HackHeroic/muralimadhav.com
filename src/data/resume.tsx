import { Icons } from "@/components/icons";
import {
  BriefcaseIcon,
  HomeIcon,
  HammerIcon,
  NotebookIcon,
  AwardIcon,
  FileText,
  Globe,
} from "lucide-react";

type ProjectType = {
  title: string;
  href: string;
  dates: string;
  active: boolean;
  description: string;
  technologies: string[];
  image?: string;
  video?: string;
  logo?: string;
  links?: readonly {
    icon: React.ReactNode;
    type: string;
    href: string;
  }[];
};

type PublicationType = {
  title: string;
  href: string;
  authors: string[];
  venue: string;
  imageSrc?: string;
  contributionNote?: string;
  citation?: string;
  citationLink?: string;
  links?: readonly {
    icon?: React.ReactNode;
    title: string;
    href: string;
  }[];
};

type HackathonType = {
  title: string;
  project?: string;
  image?: string;
  dates?: string;
  location?: string;
  description?: string;
  links?: readonly {
    icon: React.ReactNode;
    title: string;
    href: string;
  }[];
};

type AchievementType = {
  title: string;
  issuer: string;
  date: string;
  description: string;
  logoUrl?: string;
  href?: string;
};

export const DATA = {
  name: "Murali ",
  initials: "MM",
  url: "https://muralimadhav.com",
  resumeUrl: "/C Murali Madhav Resume December 2026.pdf",
  location: "India",
  locationLink: "https://www.google.com/maps/place/india",
  description:
    "Building AI-powered systems and shipping them. AI Engineer intern offer from Sanas, 8th globally at HackMIT 2026, first-author IEEE paper published at IEEE APPEEC 2026. Full-stack development, machine learning, and deep learning.",
  tagline:
    "i build for systems that break expensively. power grids, warehouses, and jarvis, who judges my sleep schedule.",
  summary:
    "fourth year CS & AI, on a 100% merit scholarship. **rank 1** in my cohort three years straight. *← i mention this unprompted.*\n\ntaught a neural network that electricity has to obey kirchhoff’s laws. *it refused.* **IEEE** accepted us anyway.\n\nfounding engineer at a dubai startup in my second year. contribution margin **up 60%**. they raised a series a. *i was, functionally, moving boxes around in a database.*\n\nspent three weeks on a puzzle contest to get into a hackathon. did it again the next year. 17th in the world, **then 8th**. *something is wrong with me :)*\n\nanyway. scroll ↓",
  // avatarUrl: "/professional.webp",
  avatarUrl: "/madhav-singapore.jpeg",
  hackathons: [
    {
      title: "HackMIT 2026 (8th Place Globally 🏆)",
      dates: "September 2026",
      location: "Cambridge, MA",
      description:
        "Achieved 8th place globally in the HackMIT Puzzle Solver Contest 2026, improving on 17th place in 2025. Participated in the Meta and Visa sponsor challenges at MIT with Unwrap, built with a four-person team (MIT, Oxford, Vanderbilt, NST); shortlisted among 25 of 200 teams in the first round.",
      links: [
        {
          title: "Code",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/Kristina-Sakayeva/hack_mit_26",
        },
        {
          title: "Live demo",
          icon: <Globe className="h-4 w-4" />,
          href: "https://hack-mit-26.vercel.app/",
        },
      ],
    },
    {
      title: "Google Big Code Challenge",
      dates: "2026",
      description:
        "Top 50 nationally in the Google Big Code Challenge; invited to the 48-hour Challenge Finale and awarded a Google Pixel device.",
    },
    {
      title: "HackMIT 2025 (17th Place Globally 🏆)",
      dates: "2025",
      location: "Cambridge, MA",
      description:
        "Achieved 17th place globally in the HackMIT Puzzle Solver Contest 2025 and runner-up in the Voloridge sponsorship challenge. Built a distributed log analyzer using parallel computing.",
    },
    {
      title: "IEEEXtreme 18.0 (2024)",
      dates: "2024",
      description:
        "Improved to a global rank of 775 and All-India rank of 224 in IEEE Hackathon.",
    },
    {
      title: "Meta Hacker Cup 2024",
      dates: "2024",
      description: "Secured rank 4553 in Meta Hacker Cup 2024.",
    },
    {
      title: "IEEEXtreme 17.0 (2023)",
      dates: "2023",
      description:
        "Achieved a global rank of 1305 and All-India rank of 446 in IEEE Hackathon.",
    },
  ] as HackathonType[],
  publications: [
    {
      title:
        "KAT-PatchTST: Physics-Informed Forecasting with Kirchhoff Conservation",
      href: "https://ieeexplore.ieee.org/document/11749997",
      authors: [
        "C. Murali Madhav",
        "R. Yadav",
        "K. Mehra",
        "A. Tewary",
        "S. Aggarwal",
      ],
      venue:
        "18th Asia-Pacific Power and Energy Engineering Conference (APPEEC), IEEE · Singapore, August 2026 · Published in IEEE Xplore, pp. 107–112",
      contributionNote:
        "First author · Stage 1 of the Watt-IF research project (Stages 2 & 3 in development, targeting ICML) · Provisional patent filing in preparation",
      links: [
        {
          icon: <Globe className="size-3 md:size-4" />,
          title: "IEEE Xplore",
          href: "https://ieeexplore.ieee.org/document/11749997",
        },
        {
          icon: <FileText className="size-3 md:size-4" />,
          title: "Read the paper",
          href: "https://drive.google.com/file/d/11kkBXDHZNQpR5bB-Vir0e4JbweyfZ98j/view?usp=drive_link",
        },
      ],
    },
  ] as PublicationType[],
  achievements: [
    {
      title: "HackMIT 2026 — 8th Globally",
      issuer: "HackMIT",
      date: "September 2026",
      description:
        "Puzzle Solver Contest · Meta & Visa challenges at MIT, shortlisted among 25 of 200 teams in the first round",
    },
    {
      title: "IEEE PES Energy Shark Tank 2026 — Top 5 & 3rd Place",
      issuer: "IEEE PES Young Professionals · APPEEC Singapore",
      date: "August 2026",
      description: "FlexGrid pitch · Certificate of Achievement",
    },
    {
      title: "University Topper — B.Tech (CS&AI)",
      issuer: "Newton School of Technology, Rishihood University",
      date: "2026",
      description: "Rank 1 in cohort as of third year",
    },
    {
      title: "Y Combinator Startup School India 2026",
      issuer: "Y Combinator",
      date: "2026",
      description: "Invite-only founder program, Bangalore",
    },
    {
      title: "1st Place — NST Startup Foundry 2026",
      issuer: "",
      date: "2026",
      description:
        "Jarvis, an AI Personal Intelligence System · pitched to Google Cloud & Microsoft for Startups",
    },
    {
      title: "Google Big Code Challenge — National Top 50",
      issuer: "Google",
      date: "2026",
      description: "Invited to the 48-hour Challenge Finale · awarded a Google Pixel",
    },
    {
      title: "Berkeley Global Access Program",
      issuer: "UC Berkeley",
      date: "2026",
      description: "Selected for the Spring 2026 and Fall 2026 semesters",
    },
    {
      title: "Runner-Up — Voloridge Sponsorship Challenge",
      issuer: "Voloridge × HackMIT",
      date: "September 2025",
      description: "HackMIT 2025 · 17th globally in the Puzzle Solver Contest",
    },
    {
      title: "Pre-Placement Offer",
      issuer: "Zuvees",
      date: "2025",
      description:
        "Built a first-of-its-kind Delivery Slot Management System",
    },
    {
      title: "JEE Advanced 2023 — All India Rank 5649",
      issuer: "National Testing Agency",
      date: "June 2023",
      description: "Offered a CSE seat at IIT Goa",
    },
    {
      title: "NTSE Scholar",
      issuer: "NCERT",
      date: "January 2020",
      description: "National Talent Search Examination",
    },
    {
      title: "2nd Place — State-Level Public Speaking Contest",
      issuer: "The Hindu",
      date: "",
      description: "",
    },
  ] as AchievementType[],
  skills: [
    "C++",
    "Java",
    "Python",
    "HTML5/CSS",
    "JavaScript",
    "Next.js",
    "Amazon Web Services (AWS)",
    "MERN",
    "NPM",
    "Webpack",
    "NumPy",
    "TensorFlow",
    "Pandas",
    "Matplotlib",
    "Flask",
    "Jira",
    "Git",
    "MySQL",
    "PostgreSQL",
    "MongoDB",
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "#experience", icon: BriefcaseIcon, label: "Experience" },
    { href: "#achievements", icon: AwardIcon, label: "Achievements" },
    { href: "#publications", icon: NotebookIcon, label: "Research" },
    { href: "#projects", icon: HammerIcon, label: "Projects" },
    // { href: "/blog", icon: NotebookIcon, label: "Blog" }
  ],
  contact: {
    email: "cmurali.m23csai@nst.rishihood.edu.in",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/HackHeroic",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/c-murali-madhav-2516602aa/",
        icon: Icons.linkedin,
        navbar: true,
      },
      Twitter: {
        name: "Twitter",
        url: "https://twitter.com",
        icon: Icons.x,
        // No X account yet: the dock icon linked to twitter.com's home page
        navbar: false,
      },
      email: {
        name: "Send Email",
        url: "#",
        icon: Icons.email,
        navbar: false,
      },
    },
  },
  work: [
    {
      company: "Sanas",
      href: "https://www.sanas.ai/",
      badges: ["Offer received"],
      location: "Bengaluru, India",
      title: "AI Engineer – Intern",
      logoUrl: "/Sanas-logo.png",
      start: "June 2026",
      end: "",
      description: (
        <>
          Received an AI Engineer internship offer for Sanas&apos;s{" "}
          <span
            style={{
              fontWeight: "bold",
              color: "var(--python-color, #306998)",
            }}
          >
            real-time speech AI platform
          </span>
          , which transforms speakers&apos; accents in real time. Made early contributions to the platform in June 2026, and later declined an extended on-site role from October 2026 to present at IEEE APPEEC and compete at HackMIT.
        </>
      ),
    },
    {
      company: "Transient AI Inc",
      href: "https://transient.ai/",
      badges: [],
      location: "New York, USA",
      title: "Software Development Engineer – Intern",
      logoUrl: "/TransientAi-logo.jpeg",
      start: "June 2025",
      end: "September 2025",
      description: (
        <>
          Developed{" "}
          <span
            style={{
              fontWeight: "bold",
              color: "var(--python-color, #306998)",
            }}
          >
            deep recurrent forecasting models
          </span>{" "}
          for stock price prediction during internal Hackathon Challenge, integrating real-time data APIs for enhanced accuracy in time-series forecasting; awarded 'Best Project' for its application in hedge fund risk analysis and revenue optimization. Collaborated on real-time insights dashboards for portfolio risk identification and market research, incorporating sentiment analysis and semantic search to support proactive strategies in investment banking and hedge funds.
        </>
      ),
    },
    {
      company: "Zuvees",
      href: "https://zuvees.ae/",
      badges: [],
      location: "United Arab Emirates (UAE)",
      title: "Software Development Engineer – Intern",
      logoUrl: "/Zuvees-logo.jpeg",
      start: "January 2025",
      end: "June 2025",
      description: (
        <>
          Developed and optimized{" "}
          <span
            style={{
              fontWeight: "bold",
              color: "var(--python-color, #306998)",
            }}
          >
            Warehouse Management System (WMS)
          </span>{" "}
          and{" "}
          <span
            style={{
              fontWeight: "bold",
              color: "var(--python-color, #306998)",
            }}
          >
            Order Management System (OMS)
          </span>{" "}
          on the MERN stack with automated order-intake and fulfilment pipelines, boosting Contribution Margin (CM1) by 60% and conversion rates from 45% to 140%. Designed scalable business process workflows for delivery, inventory, and order systems, integrating Shopify APIs, dynamic pricing via price slabs, and real-time slot management. Architected{" "}
          <span className="text-[#eb8f00] dark:text-[#ffb900]" style={{ fontWeight: "bold"}}>AWS</span>{" "}
          infrastructure (S3, RDS, EC2) and CI/CD pipelines with GitHub Actions and Docker, ensuring high availability and scalability for the Zuvees e-commerce platform.
        </>
      ),
    },
    {
      company: "Zota Health Care Ltd",
      href: "https://www.zotahealthcare.com/",
      badges: [],
      location: "Remote",
      title: "Front-End Developer – Intern",
      logoUrl: "/Zota-logo.jpeg",
      start: "June 2024",
      end: "August 2024",
      description: (
        <>
          Enhanced inventory management, improving stock tracking accuracy by{" "}
          <span style={{ fontWeight: "bold", color: "#3e9c35" }}>25%</span>{" "}
          and reducing overstocking by{" "}
          <span style={{ fontWeight: "bold", color: "#3e9c35" }}>20%</span>
          . Implemented real-time sales tracking, enabling faster decision-making and better sales analysis.
        </>
      ),
    },
  ],
  education: [
    {
      school: "Newton School of Technology, Rishihood University",
      href: "",
      degree: (
        <>
          <strong>Bachelor of Technology in Computer Science & Artificial Intelligence</strong>
        </>
      ),
      logoUrl: "/newton school -logo.jpeg",
      start: "2023",
      end: "May 2027",
      description:
        "CGPA: 3.74/4\nRelevant Coursework: Data Structures and Algorithms, Software Engineering, Operating Systems, Object-Oriented Programming, Database Management, Machine Learning, Applied Linear Algebra, Probability and Statistics, Cybersecurity, Computer Architecture, Artificial Intelligence & Machine Learning, Data Mining, Computer Networks, Advanced Machine Learning, Advanced Discrete Mathematics, and Deep Learning.",
    },
  ],
  projects: [
    {
      title: "Turtle Compiler",
      href: "https://turtle.muralimadhav.com",
      dates: "November 2026",
      active: true,
      description:
        "A compiler you can watch work. Type a turtle-graphics program and all six phases run live in the browser, from tokens and an LL(1) parse trace to three-address code, six optimization rules and bytecode for a small VM that draws the picture. After optimizing, it runs both versions on the VM to confirm the picture is unchanged. Built with a team of five for the Compiler Design and Automata course.",
      technologies: [
        "JavaScript",
        "Compilers",
        "LL(1) Parsing",
        "Bytecode VM",
        "Next.js",
        "Cloudflare Pages",
      ],
      links: [
        {
          icon: <Globe className="size-4" />,
          type: "Live demo",
          href: "https://turtle.muralimadhav.com",
        },
      ],
    },
    {
      title: "Malaria Cell Detection",
      href: "https://github.com/amathziah/malaria-detection",
      dates: "October - November 2026",
      active: true,
      description:
        "Does a 98%-accurate malaria detector still work on patients it has never seen? We rebuilt a published EfficientNet-B0 ensemble from its authors' own code, matched it within 1 pp on every headline metric and found two errors in the paper. Then, in a pre-registered test, the ensemble scored 98.45% on 40 unseen patients. Written up as an 8-page IEEE-format paper. Team of four; I built the reproduction pipeline and ran the GPU training.",
      technologies: [
        "Python",
        "TensorFlow",
        "EfficientNet",
        "Computer Vision",
        "Medical Imaging",
        "RunPod",
      ],
      links: [
        {
          icon: <Icons.github className="size-4" />,
          type: "GitHub",
          href: "https://github.com/amathziah/malaria-detection",
        },
        {
          icon: <FileText className="size-4" />,
          type: "Paper",
          href: "https://github.com/amathziah/malaria-detection/raw/main/Malaria_IEEE_Paper.pdf",
        },
      ],
    },
    {
      title: "BloomBot",
      href: "https://bloombot.muralimadhav.com",
      dates: "October 2026",
      active: true,
      description:
        "Labels every exam question with its Bloom's taxonomy level, then rewrites questions until the paper meets its blueprint. Tested on question sources it never trained on (9,855 questions from 7 sources), it beats the standard TF-IDF + SVM by +0.051 weighted F1 (p < 0.001). Colleges label the same verb differently (\"Explain\" is Remember in 55% of one set and Understand in 93% of another), so a college can teach it its own convention with a few labelled questions. A pipeline of agents plans, rewrites and verifies each question, all on a CPU.",
      technologies: [
        "Python",
        "FastAPI",
        "spaCy",
        "scikit-learn",
        "Qwen3-4B",
        "Next.js",
        "Cloudflare Pages",
      ],
      links: [
        {
          icon: <Globe className="size-4" />,
          type: "Live demo",
          href: "https://bloombot.muralimadhav.com",
        },
        {
          icon: <Icons.github className="size-4" />,
          type: "GitHub",
          href: "https://github.com/HackHeroic/bloombot",
        },
      ],
    },
    {
      title: "cuCopula",
      href: "",
      dates: "October 2026",
      active: true,
      description:
        "A GPU engine for tail-risk scenarios: numerically stable CUDA kernels for a parallel copula method, with the tests a risk desk would ask for. On an H100, covariance runs 25x faster end to end than a 22-thread CPU, and sampling 18x. A pre-registered 99% VaR backtest on 50 large US stocks (2015 to 2025) showed that volatility filtering matters far more than the choice of copula.",
      technologies: [
        "Python",
        "CUDA",
        "CuPy",
        "Copulas",
        "Risk Modeling",
        "NVIDIA H100",
      ],
    },
    {
      title: "SIEVE",
      href: "https://github.com/HackHeroic/sieve",
      dates: "September - October 2026",
      active: true,
      description:
        "Pattern mining that stays honest on autocorrelated time series. It tests tens of thousands of if-then rules and keeps only those that survive a block-permutation correction. On data with no signal, it raises a false alarm 4% of the time; the standard row-shuffle correction, 100%. Given 36 years of VIX, it rediscovered volatility clustering on its own. Custom CUDA kernels run 112x faster end to end than single-core NumPy. Started solo at HackMIT 2026.",
      technologies: [
        "Python",
        "CUDA",
        "CuPy",
        "Numba",
        "Statistics",
        "Time Series",
      ],
      links: [
        {
          icon: <Icons.github className="size-4" />,
          type: "GitHub",
          href: "https://github.com/HackHeroic/sieve",
        },
      ],
    },
    {
      title: "Unwrap",
      href: "https://hack-mit-26.vercel.app/",
      dates: "September 2026",
      active: true,
      description:
        "Spotify Wrapped for your friends' shopping, built at HackMIT 2026 with a four-person team; I co-built the Fastify + TypeScript backend. Taste match is computed from real purchases, Claude picks gifts that cite items the recipient saved, and Visa Direct splits the payment. Shortlisted among 25 of 200 teams in the first round of the Meta and Visa challenges.",
      technologies: [
        "TypeScript",
        "Fastify",
        "Next.js",
        "Supabase",
        "Claude API",
        "Visa Direct",
        "Chrome Extension",
      ],
      links: [
        {
          icon: <Globe className="size-4" />,
          type: "Website",
          href: "https://hack-mit-26.vercel.app/",
        },
        {
          icon: <Icons.github className="size-4" />,
          type: "GitHub",
          href: "https://github.com/Kristina-Sakayeva/hack_mit_26",
        },
      ],
    },
    {
      title: "Floor Detection using SVM",
      href: "https://github.com/HackHeroic/Floor_Detection_Svm",
      dates: "2024",
      active: true,
      description:
        "Implemented floor vs. non-floor pixel/region classification on indoor images using the CMM dataset and Support Vector Machines. Compared three feature-engineering approaches: RGB-only pixels, RGB plus spatial coordinates, and KMeans-based region-level features. Method 3 (KMeans regions) achieved ~92.5% test accuracy with the fastest training.",
      technologies: [
        "Python",
        "SVM",
        "scikit-learn",
        "KMeans",
        "Computer Vision",
        "COCO Annotations",
      ],
      links: [
        {
          icon: <Icons.github className="size-4" />,
          type: "GitHub",
          href: "https://github.com/HackHeroic/Floor_Detection_Svm",
        },
        {
          icon: <FileText className="size-4" />,
          type: "Report",
          href: "/C Murali Madhav - Report Floor Detection fusing SVM.pdf",
        },
      ],
    },
    {
      title: "Watt-IF",
      href: "https://drive.google.com/file/d/11kkBXDHZNQpR5bB-Vir0e4JbweyfZ98j/view?usp=drive_link",
      dates: "2025 - Present",
      active: true,
      description:
        "Physics-informed forecasting for power grids. Stage 1, KAT-PatchTST, is my first-author paper at IEEE APPEEC 2026, published in IEEE Xplore: PatchTST with a Kirchhoff conservation regularizer reaches 3.65% demand MAPE across six US balancing authorities, within 0.78 pp of the best weather-integrated baseline. Stages 2 and 3 (grid bottleneck analysis and a grid-partition policy) are in development, targeting ICML.",
      technologies: [
        "Python",
        "Deep Learning",
        "PatchTST",
        "TimeXer",
        "Physics-Informed ML",
        "Time-Series Forecasting",
      ],
      links: [
        {
          icon: <FileText className="size-4" />,
          type: "Paper",
          href: "https://drive.google.com/file/d/11kkBXDHZNQpR5bB-Vir0e4JbweyfZ98j/view?usp=drive_link",
        },
        {
          icon: <Globe className="size-4" />,
          type: "IEEE Xplore",
          href: "https://ieeexplore.ieee.org/document/11749997",
        },
      ],
    },
    {
      title: "Distributed Log Analyzer using Parallel Computing",
      href: "",
      dates: "2025",
      active: true,
      description:
        "Implemented a distributed system using MPI (Message Passing Interface) in C++ to parallelize log file parsing and anomaly detection across multiple nodes, reducing analysis time by 70% for large-scale server logs. Integrated parallel reduction techniques for aggregating metrics like error rates and response times, enabling real-time monitoring and scalable debugging in cloud environments.",
      technologies: [
        "C++",
        "MPI",
        "Parallel Computing",
        "Distributed Systems",
        "Log Analysis",
      ],
    },
    {
      title: "Monte Carlo Simulation for Stock Portfolio",
      href: "https://github.com/HackHeroic/Monte_Carlo_Simulation",
      dates: "2024",
      active: true,
      description:
        "Developed a Monte Carlo simulation to estimate stock portfolio values, modeling returns with Cholesky decomposition. Simulated 100 portfolio projections over 100 days to assess risk and future performance.",
      technologies: [
        "Python",
        "Monte Carlo Simulation",
        "Financial Modeling",
        "NumPy",
        "Pandas",
      ],
      links: [
        {
          icon: <Icons.github className="size-4" />,
          type: "GitHub",
          href: "https://github.com/HackHeroic/Monte_Carlo_Simulation",
        },
      ],
    },
    {
      title: "Optiforge Neural Options Pricing",
      href: "https://github.com/HackHeroic/optiforge",
      dates: "2024",
      active: true,
      description:
        "Developed a neural option pricing system integrating deep sequence architectures with GARCH volatility, benchmarked against Black-Scholes, enabling quantitative comparison between ML based and Analytical pricing. Built an Interactive Dashboard with heatmaps, sensitivity analysis (price vs spot, volatility) and Multiple Models Trains with different features to visualize pricing behavior and model errors across market conditions.",
      technologies: [
        "Python",
        "LSTM",
        "GARCH",
        "TensorFlow",
        "Financial Modeling",
        "Machine Learning",
      ],
      links: [
        {
          icon: <Icons.github className="size-4" />,
          type: "GitHub",
          href: "https://github.com/HackHeroic/optiforge",
        },
      ],
    },
    {
      title: "Image to Audio (Assistive Tech for Visually Impaired)",
      href: "https://github.com/HackHeroic/Image_to_Audio",
      dates: "2024",
      active: true,
      description:
        "Built an AI-powered Flask app that generates audio descriptions from images using Salesforce's BLIP image captioning model, combined with SVM-based floor classification (RGB-only, RGB+spatial, and KMeans-region feature strategies on a self-built dataset) to enhance environmental awareness. Converts uploaded images to speech using a text-to-speech engine, making it a practical assistive tool for visually impaired users.",
      technologies: [
        "Python",
        "Flask",
        "BLIP",
        "Computer Vision",
        "Text-to-Speech",
        "Assistive Technology",
      ],
      links: [
        {
          icon: <Icons.github className="size-4" />,
          type: "GitHub",
          href: "https://github.com/HackHeroic/Image_to_Audio",
        },
      ],
    },    
    {
      title: "Stock Price Prediction using LSTM",
      href: "https://github.com/HackHeroic/Stock-Price-Predictor",
      dates: "December 2024 - January 2025",
      active: true,
      description:
        "Implemented a Long Short-Term Memory (LSTM) neural network to predict stock prices based on historical data. The model leverages time-series forecasting techniques, processes real-time stock data using yfinance, and scales data with MinMaxScaler for improved performance. It predicts the next day's stock price and visualizes results against actual market data. The architecture consists of stacked LSTM layers with dropout regularization to enhance prediction accuracy while preventing overfitting.",
      technologies: [
        "Python",
        "LSTM",
        "Deep Learning",
        "TensorFlow",
        "Keras",
        "Time-Series Forecasting",
        "Quantitative Finance",
        "yfinance",
      ],
      links: [
        {
          icon: <Icons.github className="size-4" />,
          type: "GitHub",
          href: "https://github.com/HackHeroic/Stock-Price-Predictor",
        },
      ],
    },
    {
      title: "CIFAR-10 Image Classification using CNN",
      href: "https://github.com/HackHeroic/Image-classification-",
      dates: "2024",
      active: true,
      description:
        "Developed a Convolutional Neural Network (CNN) to classify images from the CIFAR-10 dataset, which contains 60,000 images across 10 categories (airplanes, cars, birds, etc.). The model was trained using TensorFlow and Keras, achieving an accuracy of approximately 72%. The architecture includes 3 convolutional layers with MaxPooling for feature extraction.",
      technologies: [
        "Python",
        "CNN",
        "Deep Learning",
        "TensorFlow",
        "Keras",
        "Computer Vision",
        "OpenCV",
        "Image Classification",
      ],
      links: [
        {
          icon: <Icons.github className="size-4" />,
          type: "GitHub",
          href: "https://github.com/HackHeroic/Image-classification-",
        },
      ],
    },
    {
      title: "File Organizer App",
      href: "https://github.com/HackHeroic/file_organizer",
      dates: "2024",
      active: true,
      description:
        "A console-based file management application in C that demonstrates OS file system concepts. Automatically organizes files into categorized folders (Documents, Images, Audio, Videos, Others) based on extensions using system calls like mkdir(2), readdir(3), rename(2), and stat(2). Includes a Next.js web app with file explorer, kernel log of OS operations, and syscall documentation.",
      technologies: [
        "C",
        "Next.js",
        "Node.js",
        "File System APIs",
        "Operating Systems",
      ],
      links: [
        {
          icon: <Icons.github className="size-4" />,
          type: "GitHub",
          href: "https://github.com/HackHeroic/file_organizer",
        },
      ],
    },
  ] as ProjectType[],
} as const;
