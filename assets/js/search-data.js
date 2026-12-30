// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-posts",
          title: "Posts",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/posts/";
          },
        },{id: "nav-publications",
          title: "publications",
          description: "Journal papers, IEEE conference proceedings, and book chapters in TinyML, Edge AI, and healthcare systems, in reverse chronological order.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "projects",
          description: "Research projects in TinyML, Edge AI, biosignal processing, wearable healthcare, and assistive robotics.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "Curriculum Vitae of Fazlay Rabby, Master&#39;s researcher in Instrument Science and Technology at China Jiliang University, specializing in TinyML, Edge AI, and privacy-preserving federated learning for robotics and healthcare.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "post-federated-tinyml-for-e-bike-safety-detecting-phone-distraction-without-collecting-your-data",
        
          title: "Federated TinyML for E-Bike Safety: Detecting Phone Distraction Without Collecting Your Data",
        
        description: "My emerging research direction: privacy-preserving federated TinyML across heterogeneous Android and iPhone smartphones to detect student phone-use distraction during e-bike riding — without raw sensor data leaving the device.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/federated-tinyml-ebike-safety/";
          
        },
      },{id: "post-new-directions-tinyml-where-the-cloud-cannot-go",
        
          title: "New Directions: TinyML Where the Cloud Cannot Go",
        
        description: "Three project directions I am developing — SmartBowel Wear, adverse glycaemic event forecasting on Cortex-M, and ASD attention quantification with AR and computer vision — and the principle connecting them.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/new-directions-tinyml-healthcare/";
          
        },
      },{id: "post-120-seconds-to-personalize-on-device-adaptive-tinyml-for-semg-wheelchair-control",
        
          title: "120 Seconds to Personalize: On-Device Adaptive TinyML for sEMG Wheelchair Control",
        
        description: "Leave-one-subject-out accuracy rose from 56.8% to 95.5% after 120 seconds of on-device personalization on a 256 KB Arduino Nano 33 BLE Sense Lite (manuscript under review at Journal of Neural Engineering).",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/on-device-personalization-wheelchair/";
          
        },
      },{id: "post-hello-hangzhou-starting-my-master-39-s-at-china-jiliang-university",
        
          title: "Hello, Hangzhou: Starting My Master&#39;s at China Jiliang University",
        
        description: "Beginning a master&#39;s in Instrument Science and Technology at China Jiliang University, Hangzhou, on the President&#39;s Scholarship — and where my TinyML research goes next.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/hello-hangzhou/";
          
        },
      },{id: "post-tinysensenet-a-lightweight-semg-imu-fusion-network-using-tinyml",
        
          title: "TinySenseNet: A Lightweight sEMG-IMU Fusion Network Using TinyML",
        
        description: "Published in IEEE COMPAS 2025: A novel architecture for mechanical arm control in low-resource settings.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/tinysensenet/";
          
        },
      },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-received-the-best-paper-award-at-ieee-iceeie-2025-for-scalable-hand-gesture-recognition-from-surface-electromyography-semg-signals-using-a-hybrid-deep-learning-model-evaluated-on-diverse-datasets-and-the-gold-standard-of-the-duke-of-edinburgh-s-international-award-in-2025",
          title: 'Received the Best Paper Award at IEEE ICEEIE 2025 for “Scalable Hand Gesture...',
          description: "",
          section: "News",},{id: "news-our-paper-tinysensenet-a-lightweight-semg-imu-fusion-network-using-tinyml-for-mechanical-arm-control-in-low-resource-settings-was-published-at-ieee-compas-2025-1-46-kb-model-23-8-ms-latency-97-2-accuracy",
          title: 'Our paper “TinySenseNet: A Lightweight sEMG-IMU Fusion Network Using TinyML for Mechanical Arm...',
          description: "",
          section: "News",},{id: "news-started-my-master-s-in-instrument-science-and-technology-at-china-jiliang-university-hangzhou-on-the-president-s-scholarship-full-tuition-waiver-with-monthly-living-expenses-covered",
          title: 'Started my Master’s in Instrument Science and Technology at China Jiliang University, Hangzhou,...',
          description: "",
          section: "News",},{id: "projects-wearable-motor-behavior-monitoring-for-asd",
          title: 'Wearable Motor Behavior Monitoring for ASD',
          description: "A continuous, passive IMU sensing platform using Fitbit Versa 3 for ASD behavioral monitoring.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_fitbit/";
            },},{id: "projects-evo-extractor-framework",
          title: 'Evo_Extractor Framework',
          description: "A Framework for High-Fidelity sEMG Signal Acquisition.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_evo/";
            },},{id: "projects-adaptive-tinyml-semg-wheelchair-control",
          title: 'Adaptive TinyML sEMG Wheelchair Control',
          description: "Fully on-device, user-personalized sEMG wheelchair control on a 256 KB microcontroller (LOSO accuracy 56.8% to 95.5% after 120-second personalization).",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_wheelchair/";
            },},{id: "projects-privacy-preserving-federated-tinyml-for-e-bike-safety",
          title: 'Privacy-Preserving Federated TinyML for E-Bike Safety',
          description: "Federated TinyML across heterogeneous Android/iPhone smartphones to detect distracted e-bike riding without raw data leaving the device.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_federated_ebike/";
            },},{id: "projects-adverse-glycaemic-event-forecasting-on-edge-devices",
          title: 'Adverse Glycaemic Event Forecasting on Edge Devices',
          description: "Resource-efficient hypoglycaemia forecasting from CGM time-series data for ARM Cortex-M wearable platforms.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_glycaemic/";
            },},{id: "projects-smartbowel-wear",
          title: 'SmartBowel Wear',
          description: "Textile-based wearable for colorectal cancer risk stratification using MEMS acoustic sensors and on-device TinyML.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_smartbowel/";
            },},{id: "projects-asd-attention-quantification-via-ar-amp-computer-vision",
          title: 'ASD Attention Quantification via AR &amp;amp; Computer Vision',
          description: "Automated attention and distraction quantification for children with ASD during augmented-reality literacy tasks.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_asd_attention/";
            },},{id: "teachings-data-science-fundamentals",
          title: 'Data Science Fundamentals',
          description: "This course covers the foundational aspects of data science, including data collection, cleaning, analysis, and visualization. Students will learn practical skills for working with real-world datasets.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/data-science-fundamentals/";
            },},{id: "teachings-introduction-to-machine-learning",
          title: 'Introduction to Machine Learning',
          description: "This course provides an introduction to machine learning concepts, algorithms, and applications. Students will learn about supervised and unsupervised learning, model evaluation, and practical implementations.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/introduction-to-machine-learning/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%66%61%7A%6C%61%79.%72%61%62%62%79@%69%65%65%65.%6F%72%67", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/fazlayofficial", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/fazlayrabbyofficial", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=DhNowuUAAAAJ", "_blank");
        },
      },{
        id: 'social-cv',
        title: 'CV',
        section: 'Socials',
        handler: () => {
          window.open("/assets/pdf/cv.pdf", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
