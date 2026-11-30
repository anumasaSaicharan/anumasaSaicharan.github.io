import { Project, Experience, SkillCategory } from './types';

export const PROJECTS: Project[] = [
  {
    id: 'emtransq',
    title: 'EmtransQ',
    category: 'Product Traceability & Authentication | SaaS',
    architecture: 'Multi-Tenant Monolithic SaaS',
    status: 'Commercial Production',
    scale: '~200,000 generated UIDs (2 customer companies)',
    ownership: 'Independent technical owner',
    description: 'Subscription-based multi-tenant SaaS platform for product traceability and authenticity verification. Provisions isolated tenant databases, enforces UID quotas via subscription billing, and serves Redis-backed QR verification flows.',
    technologies: ['Java 17', 'Spring Boot', 'React.js', 'MySQL', 'Redis', 'Flyway', 'Spring Security', 'JWT', 'OAuth 2.0', 'Cashfree', 'AWS EC2', 'Nginx'],
    details: {
      problem: 'Brands needed a subscription-ready traceability platform that guarantees strict customer data isolation, prevents unauthorized UID over-generation, and handles fast public QR authenticity checks.',
      solution: 'Engineered a multi-tenant monolithic SaaS architecture with a central tenant registry, automated per-tenant MySQL database provisioning via Flyway, JWT-driven tenant database routing, Cashfree billing, and Redis-backed QR verification.',
      technicalDecisions: [
        'Central parent registry with automated database-per-tenant provisioning and Flyway migrations',
        'JWT-based tenant identification and dynamic datasource routing across isolated schemas',
        'Spring Security with OAuth 2.0, refresh tokens, and single-device forced session invalidation',
        'Cashfree payment gateway integration with subscription lifecycle and UID quota enforcement',
        'Redis-backed QR verification lookup to reduce primary database read load',
        'Production deployment on AWS EC2 behind Nginx reverse proxy'
      ]
    }
  },
  {
    id: 'primaryoperator',
    title: 'Primary Operator Interface',
    category: 'Industrial Serialization & CDC Sync',
    architecture: 'Offline-Capable Plant + Central Cloud',
    status: 'Plant Trials Completed',
    ownership: 'Sole developer',
    description: 'Industrial label printing, product serialization, and QR authenticity platform connecting local manufacturing plant lines with centralized verification infrastructure.',
    technologies: ['Java 17', 'Spring Boot', 'React.js', 'MySQL', 'Apache Kafka', 'Debezium', 'CDC', 'TCP/IP Sockets', 'Spring Security', 'JWT', 'AWS'],
    details: {
      technicalDecisions: [
        'TCP/IP socket integration with industrial Domino printers using five-command buffering',
        '24-character alphanumeric UID generation combining SecureRandom, UUID, and manufacturing context with uniqueness constraints',
        'Embedded Debezium inside Spring Boot capturing MySQL binary log changes into Apache Kafka',
        'Offline-capable plant operations with automatic synchronization recovery, duplicate handling, and acknowledgement tracking',
        'JWT/Spring Security operator access control, company-specific verification domains, and permission-based consumer scan history'
      ]
    }
  },
  {
    id: 'savvynutri',
    title: 'Savvy Nutri LIMS/MES',
    category: 'Pharmaceutical Manufacturing & Quality',
    architecture: 'Monolithic Enterprise Application',
    status: 'Development Completed',
    ownership: 'Technical lead (3–4 devs) & sole finisher',
    description: 'Comprehensive pharmaceutical LIMS and MES digitizing end-to-end manufacturing, material traceability, quality testing, and compliance-oriented workflows.',
    technologies: ['Java 17', 'Spring Boot', 'React.js', 'MySQL', 'Spring Security', 'JWT', 'OAuth 2.0'],
    details: {
      technicalDecisions: [
        'Initially led 3–4 developers across module setup, code reviews, and estimation before completing the system independently',
        'Order-to-dispatch coverage: sales/purchase orders, raw material procurement, GRN, and material issuance',
        'Quality and manufacturing workflows: sample collection, QC/QA approvals, BMR, IPQC, and FGQC',
        'CAPA, deviations, OOS management, document management, packing, inventory, and dispatch'
      ]
    }
  },
  {
    id: 'vyaparmitra',
    title: 'Vyapar Mitra',
    category: 'Retailer, Distributor & Employee Engagement',
    architecture: 'Transactional Backend & Multi-DB Sync',
    status: 'Production',
    scale: '~100,000 network records',
    ownership: 'Primary backend owner',
    description: 'Agricultural retailer, distributor, and employee engagement platform built from scratch, powering hierarchical operations, loyalty transfers, Zaggle redemptions, and third-party agri-services.',
    technologies: ['Java 17', 'Spring Boot', 'Hibernate', 'MySQL', 'JDBC', 'JdbcTemplate', 'JMeter', 'AWS', 'Tomcat'],
    details: {
      technicalDecisions: [
        'Pessimistic locking to prevent concurrent loyalty calculation inconsistencies and duplicate refunds',
        'Zaggle redemption integration with full/partial refund reconciliation and transaction/order-item validation',
        'Multi-database connectivity via JdbcTemplate with 3x daily scheduled sync (500–1,000 paginated records/batch)',
        'Thread-based QR processing (up to 30 QR codes/batch) and JMeter load testing up to 500 API requests',
        'Role-based hierarchical access control, OTP/SMS/DLT login, and Weather, Pest, Crop Disease, and Mandi APIs'
      ]
    }
  },
  {
    id: 'subeejkisan',
    title: 'Subeej Kisan',
    category: 'Farmer Engagement & Operations',
    status: 'Production',
    scale: '~150,000 farmer records',
    ownership: 'Backend contributor',
    description: 'Farmer onboarding, referral, and agricultural assistance platform supporting master data reporting and field-level operations.',
    technologies: ['Java 17', 'Spring Boot', 'Hibernate', 'MySQL', 'AWS'],
    details: {
      technicalDecisions: [
        'Master data APIs and reporting pipelines across ~150,000 farmer database records',
        'Weather and crop disease diagnosis integrations reusing components built for Vyapar Mitra',
        'Cross-application Mandi price retrieval to eliminate redundant external API calls'
      ]
    }
  },
  {
    id: 'mcrc',
    title: 'MCRC (Multi Crop Research Center)',
    category: 'Agricultural Research Operations',
    status: 'Production',
    ownership: 'Backend developer & production support',
    description: 'Enterprise platform for Corteva Agriscience managing agricultural research operations, central-store inventory, equipment tracking, and maintenance workflows.',
    technologies: ['Java 17', 'Spring Boot', 'Hibernate', 'Microsoft SQL Server', 'Maven', 'IBM Cloud', 'Tomcat'],
    details: {
      technicalDecisions: [
        'Greenfield Spring Boot REST API development backed by Hibernate and Microsoft SQL Server',
        'Advocated adoption of Java 17 and Maven-based dependency management',
        'Resolved recurring application shutdowns by reconfiguring Tomcat JVM heap allocation to 4 GB'
      ]
    }
  }
];

export const EXPERIENCES: Experience[] = [
  {
    id: 'exp1',
    company: 'Logiq Systems Hub Private Limited',
    role: 'Senior Java Software Engineer',
    period: 'Sep 2025 – Present',
    description: [
      'Own architecture, backend engineering, and production delivery for EmtransQ, a multi-tenant SaaS traceability platform (~200,000 UIDs generated across two customer companies) using Java 17, Spring Boot, MySQL, Redis, Flyway, and Cashfree.',
      'Sole developer for Primary Operator Interface, integrating industrial Domino printers via TCP/IP sockets and implementing offline-resilient plant-to-cloud sync with embedded Debezium, MySQL binary logging, and Apache Kafka.',
      'Led a team of 3–4 developers during the initial build of Savvy Nutri LIMS/MES—handling BRDs, architecture, estimation, task allocation, and code reviews—before completing full-lifecycle workflows independently.',
      'Manage end-to-end delivery across client demonstrations, Spring Security/JWT/OAuth 2.0 authentication, React.js UI workflows, and AWS EC2/Nginx deployments.'
    ]
  },
  {
    id: 'exp2',
    company: 'Empover i-Tech Pvt. Ltd.',
    role: 'Assistant System Engineer',
    period: 'Apr 2023 – Sep 2025',
    description: [
      'Built the Vyapar Mitra backend from scratch (~100,000 retailer, distributor, and employee records), implementing hierarchical RBAC, loyalty point transfers, Zaggle redemptions, and full/partial refund reconciliation.',
      'Prevented concurrent loyalty calculation inconsistencies using pessimistic locking, added multi-database sync via JdbcTemplate (3x daily, 500–1,000 records/batch), and ran JMeter tests up to 500 API requests.',
      'Contributed master data APIs, reporting, and cross-application Mandi/Weather/Crop Disease integrations for Subeej Kisan (~150,000 farmer records).',
      'Developed greenfield Spring Boot REST APIs with Hibernate and MS SQL Server for MCRC (Corteva Agriscience), championed Java 17 and Maven adoption, and resolved recurring shutdowns by tuning Tomcat JVM heap to 4 GB.'
    ]
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Languages & Core Java',
    skills: ['Java 17', 'Java 8', 'SQL', 'OOP', 'Collections & Streams', 'Multithreading & Concurrency']
  },
  {
    title: 'Backend & Security',
    skills: ['Spring Boot', 'Spring Security', 'Spring Data JPA', 'Hibernate', 'RESTful APIs', 'JWT', 'OAuth 2.0', 'RBAC']
  },
  {
    title: 'Databases & Engineering',
    skills: ['MySQL', 'Microsoft SQL Server', 'Redis', 'JDBC', 'JdbcTemplate', 'Pessimistic Locking', 'Indexing & Query Optimization', 'Flyway']
  },
  {
    title: 'Messaging & Architecture',
    skills: ['Apache Kafka', 'Debezium', 'Change Data Capture (CDC)', 'Multi-Tenant SaaS', 'Event-Driven Architecture', 'TCP/IP Sockets', 'Scheduled Batch Processing']
  },
  {
    title: 'Cloud & Deployment',
    skills: ['AWS EC2', 'AWS S3', 'Nginx', 'Apache Tomcat', 'IBM Cloud', 'Linux', 'Git', 'Maven']
  },
  {
    title: 'Testing & Tools',
    skills: ['JUnit', 'Mockito', 'JMeter', 'Postman', 'Unit & API Testing']
  },
  {
    title: 'Frontend & AI-Assisted Engineering',
    skills: ['React.js', 'OpenAI Codex', 'Claude Code', 'GitHub Copilot', 'Gemini Code Assist']
  },
  {
    title: 'Familiarity',
    skills: ['Microservices', 'Spring Cloud', 'Flutter']
  }
];
