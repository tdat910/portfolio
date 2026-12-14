export const config = {
    developer: {
        name: "Tong Dat",
        fullName: "Nguyen Huu Tong Dat",
        title: "Software Engineer",
        description: "Final-year Software Engineering student at Passerelles Numériques Vietnam (PNV), passionate about full-stack web development, data processing, and building impactful software solutions."
    },
    social: {
        github: "tdat910",
        email: "dat.nguyen27@student.passerellesnumeriques.org",
        location: "Da Nang, Vietnam"
    },
    about: {
        title: "About Me",
        description: "I'm a <highlight>Software Engineer</highlight> and final-year student at <gradient>Passerelles Numériques Vietnam</gradient> (PNV). Experienced in <gradient>full-stack web development</gradient> and data processing, I build <glow>scalable RESTful APIs</glow>, interactive React dashboards, and clean user experiences. Certified in <glow>Google AI Essentials & Cybersecurity</glow>, I constantly seek opportunities to sharpen my skills and contribute to impactful projects."
    },
    experiences: [
        {
            position: "Specialization Module - Testing",
            company: "Shade of Hue",
            period: "12/2026 - 01/2027",
            location: "Da Nang City",
            description: "Completed a 6-week intensive Manual & Automation Testing training program (Dec 2026 – Jan 2027) covering PSTE Manual Testing, AI-assisted testing, Selenium WebDriver (POM, TestNG, Grid, Jenkins), and Playwright (locators, fixtures, network mocking, debugging).",
            responsibilities: [
                "Mastered manual testing fundamentals: SDLC, test planning, test case design, bug reporting, and mobile testing (PSTE)",
                "Applied AI-assisted manual, exploratory, and automated testing workflows with prompt engineering",
                "Built automated test suites using Selenium WebDriver, Page Object Model, data-driven testing, TestNG, Selenium Grid, and Jenkins",
                "Developed end-to-end Playwright tests with resilient locators, fixtures, hooks, authentication, network mocking, and trace debugging"
            ],
            technologies: ["Manual Testing", "Selenium", "Playwright", "TestNG", "Jenkins", "AI-Assisted Testing"]
        },
        {
            position: "Software Engineer - Intern",
            company: "Aufinia Company",
            period: "06/2026 - 08/2026",
            location: "Da Nang City",
            description: "Migrated SAP audit analytics pipelines from ECC to S/4HANA using Python (Polars), validated Order-to-Cash test datasets in MySQL, and updated JavaScript dashboard logic to ensure accurate audit visualization.",
            responsibilities: [
                "Migrated SAP audit analytics code from ECC to S/4HANA using Python (Polars), updating table and field mappings and business logic.",
                "Wrote 40 Python test data scripts for the Order-to-Cash (sales and customer payment) process and verified that the data displayed correctly on dashboards.",
                "Updated dashboard formulas in the JavaScript front end to match S/4HANA tables and fields.",
                "Debugged Python data pipelines, validated output in MySQL, and collaborated through GitHub."
            ],
            technologies: ["ReactJS", "TypeScript", "NodeJS", "Polars", "AG Grid", "GitHub"]
        },
        {
            position: "Full Stack Developer",
            company: "Community Event Platform",
            period: "04/2026 - 05/2026",
            location: "Da Nang City",
            description: "Translated business requirements into technical specifications through direct client consultation, architected scalable RESTful APIs using PHP 3-layer architecture, and built responsive UIs with ReactJS.",
            responsibilities: [
                "Translated business requirements into technical specifications through direct client consultation",
                "Architected scalable RESTful APIs using PHP 3-layer architecture to ensure code maintainability",
                "Constructed responsive, component-based UIs with ReactJS for a modern user experience"
            ],
            technologies: ["ReactJS", "PHP", "RESTful APIs", "3-Layer Architecture"]
        },
        {
            position: "Leader | Full Stack Developer",
            company: "Library Management System",
            period: "01/2026 - 02/2026",
            location: "Da Nang City",
            description: "Led development of a web-based library management website to replace handwritten book management, implementing book borrowing/returning workflows and search features delivered on schedule.",
            responsibilities: [
                "Built a library management website to replace handwritten book management with a faster web-based solution",
                "Analyzed customer requirements and developed book borrowing/returning workflow and book search feature",
                "Delivered the project on time; the borrowing/returning process helped admins manage tasks more efficiently"
            ],
            technologies: ["HTML", "CSS", "PHP", "MySQL"]
        },
        {
            position: "Software Engineering Student",
            company: "Passerelles Numériques Vietnam (Da Nang College)",
            period: "2024 - 2027",
            location: "Da Nang, Vietnam",
            description: "Pursuing a Diploma in Software Engineering (2024 - 2027), building strong foundations in full-stack development, databases, Java, Python, and earning Google AI Essentials & Google Cybersecurity certificates.",
            responsibilities: [
                "Studying Diploma in Software Engineering at Passerelles Numériques Vietnam / Da Nang College",
                "Developing full-stack web applications with HTML/CSS/JavaScript, PHP/Laravel, ReactJS, and MySQL/SQL Server",
                "Earned Google AI Essentials and Google Cybersecurity certificates"
            ],
            technologies: ["HTML/CSS/JS", "PHP/Laravel", "MySQL/SQL Server", "Java/Python", "Git/GitHub"]
        }
    ],
    projects: [
        {
            id: 1,
            title: "SAP Audit Analytics & Dashboards",
            category: "Full Stack / Data Analytics",
            technologies: "ReactJS, TypeScript, NodeJS, Polars, AG Grid",
            image: "/images/project-sap-audit.jpg",
            link: "https://github.com/tdat910",
            description: "Built during my Software Engineer internship at Aufinia Company. Processed and analyzed risky SAP datasets using Polars—cutting data processing time by 60%—and developed 15 interactive dashboards containing 60 charts and 30 data tables with React and AG Grid to support audit visualization."
        },
        {
            id: 2,
            title: "Community Event Platform",
            category: "Full Stack Web",
            technologies: "ReactJS, PHP (3-Layer Architecture), RESTful APIs",
            image: "/images/project-community-event.jpg",
            link: "https://github.com/ALangThiThom/DevenT-Advanced-Web-Project",
            description: "Translated business requirements into technical specifications through direct client consultation. Architected scalable RESTful APIs using PHP 3-layer architecture for maintainability and constructed responsive, component-based UIs with ReactJS for a modern user experience."
        },
        {
            id: 3,
            title: "Library Management System",
            category: "Full Stack Web (Team Leader)",
            technologies: "HTML, CSS, PHP, MySQL",
            image: "/images/project-library-system.jpg",
            link: "https://github.com/danhwn06-be/eBooks-library",
            description: "Led the team to build a web-based library management solution replacing handwritten book tracking. Analyzed customer requirements, developed the book borrowing/returning workflow and book search feature, and delivered on time so admins could manage tasks efficiently."
        },
        {
            id: 4,
            title: "Fashi Shop",
            category: "Full Stack E-Commerce",
            technologies: "React (Vite), Node.js, Express, PostgreSQL, Google Gemini AI",
            image: "/images/project-4.webp",
            link: "https://github.com/tdat910/Fashi-Shop",
            description: "Fashion e-commerce web application featuring product pagination and an integrated Google Gemini AI chatbot connected directly to PostgreSQL for product consultation, powered by a React (Vite) frontend and Node.js/Express REST API."
        },
        {
            id: 5,
            title: "Stationery Shop Website",
            category: "Full Stack E-Commerce",
            technologies: "Laravel, PHP, Blade, MySQL, HTML, CSS, JavaScript",
            image: "/images/project-5.webp",
            link: "https://github.com/tdat910/stationery-shop-website",
            description: "Stationery store management and e-commerce system built with Laravel following the MVC pattern. Includes Gmail authentication, role-based access control, product CRUD, shopping cart, order management and history, search/filtering, and AI product recommendations."
        }
    ],
    contact: {
        email: "dat.nguyen27@student.passerellesnumeriques.org",
        phone: "0814-835-896",
        github: "https://github.com/tdat910",
        linkedin: "https://www.linkedin.com/in/nguyenhuutongdat/",
        twitter: "",
        facebook: "",
        instagram: ""
    },
    skills: {
        develop: {
            title: "FULL-STACK",
            description: "Modern web apps & scalable RESTful APIs",
            details: "Building responsive, component-based UIs with ReactJS & TypeScript and architecting maintainable backends using PHP (3-layer architecture), Laravel, and Node.js with MySQL and SQL Server.",
            tools: ["HTML/CSS", "JavaScript", "TypeScript", "ReactJS", "Node.js", "PHP", "Laravel", "MySQL", "SQL Server", "REST APIs"]
        },
        design: {
            title: "DATA & TOOLS",
            description: "Data processing, dashboards & agile delivery",
            details: "Analyzing datasets with Python and Polars, building rich interactive dashboards with AG Grid, and collaborating via Git/GitHub and Agile/Scrum. Certified in Google AI Essentials & Google Cybersecurity.",
            tools: ["Python", "Polars", "AG Grid", "Java", "Git/GitHub", "Agile/Scrum", "Google AI Essentials", "Google Cybersecurity"]
        }
    }
};
