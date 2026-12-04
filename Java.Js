const PORTFOLIO_DATA = {
    email: "Manithl770@gmail.com",
    github: "https://github.com/ManithSmos",

    pillars: [
        {
            number: "01",
            title: "Information Systems & Analysis",
            description: "Translating operational workflows into structured specifications using UML diagrams, Data Flow Diagrams (DFD), and role-based access models.",
            points: [
                "Requirements Engineering & SRS Documentation",
                "UML Use Case, Sequence & Activity Modeling",
                "Inventory, POS & Workflow Optimization"
            ]
        },
        {
            number: "02",
            title: "IT Support & Infrastructure",
            description: "Diagnosing hardware, operating system, and network connectivity issues with structured root-cause resolution and user-focused documentation.",
            points: [
                "Windows & Linux System Administration",
                "TCP/IP, VLANs & Cisco Packet Tracer Routing",
                "Endpoint Troubleshooting & Incident Triage"
            ]
        },
        {
            number: "03",
            title: "Full-Stack & Mobile Development",
            description: "Engineering maintainable, modular business applications with clean separation of concerns, REST APIs, and responsive user interfaces.",
            points: [
                "ASP.NET Core MVC (C#) & Entity Framework",
                "PHP / Laravel & Java Spring Boot",
                "Dart / Flutter, JavaScript (ES6+), HTML5 & CSS3"
            ]
        },
        {
            number: "04",
            title: "Database & Data Integrity",
            description: "Designing scalable relational schemas normalized to Third Normal Form (3NF) with strict referential integrity and reporting queries.",
            points: [
                "Microsoft SQL Server (SSMS) & MySQL",
                "ERD Modeling & 3NF Schema Normalization",
                "Stored Procedures, Indexing & Audit Logs"
            ]
        }
    ],

    architectureLayers: {
        presentation: {
            eyebrow: "LAYER 01 // PRESENTATION & CLIENT",
            title: "Responsive Web & Cross-Platform Client Interfaces",
            summary: "Interfaces built for fast operational workflows, live search filtering, and mobile compatibility across desktop and handheld devices.",
            standards: [
                "Mobile-first responsive HTML5, CSS3, and modular ES6+ JavaScript",
                "Cross-platform mobile application views built with Dart & Flutter",
                "Front-end service integration via Postman-verified REST APIs and EmailJS"
            ]
        },
        application: {
            eyebrow: "LAYER 02 // APPLICATION & BUSINESS LOGIC",
            title: "MVC & Service-Oriented Backend Architecture",
            summary: "Clean, comment-free production code separating routing, validation, role permissions, and business rules.",
            standards: [
                "ASP.NET Core MVC (C#) with strongly-typed ViewModels and server validation",
                "PHP Laravel & Java Spring Boot RESTful endpoints",
                "Role-Based Access Control (RBAC) separating staff, manager, and admin workflows"
            ]
        },
        database: {
            eyebrow: "LAYER 03 // DATA PERSISTENCE & 3NF",
            title: "Normalized Relational Database Architecture",
            summary: "Eliminating data redundancy and update anomalies through strict Entity-Relationship modeling and Third Normal Form schemas.",
            standards: [
                "Microsoft SQL Server (SSMS) & MySQL schema design up to 3NF",
                "Foreign-key referential integrity, indexing, and transaction-safe stock updates",
                "Automated inventory valuation and daily sales audit queries"
            ]
        },
        infrastructure: {
            eyebrow: "LAYER 04 // NETWORKING & IT SUPPORT",
            title: "Network Topology, OS Admin & Incident Resolution",
            summary: "Ensuring reliable connectivity, workstation readiness, and structured L1/L2 troubleshooting across Windows and Linux environments.",
            standards: [
                "Subnetting, VLAN configuration, and routing simulation in Cisco Packet Tracer",
                "Windows & Linux workstation configuration, permissions, and local server stacks (XAMPP)",
                "Root-cause hardware/software diagnostics and user support documentation"
            ]
        }
    },

    projects: [
        {
            id: "pos",
            categories: ["is"],
            tag: "System Specification & POS",
            year: "2026",
            title: "Milk Tea & Coffee Shop Management System",
            summary: "End-to-end operational specification covering real-time ingredient stock tracking, granular staff role permissions, and daily sales analytics.",
            stack: ["UML / DFD", "3NF Database", "RBAC Security"],
            repoUrl: "https://github.com/ManithSmos",
            problem: "Manual order taking and untracked ingredient usage led to stock discrepancies and slow end-of-day reconciliation.",
            architecture: "Modeled complete system workflows using Use Case diagrams, Data Flow Diagrams (DFD), and a 3NF relational schema separating recipes, raw stock batches, and role-based user accounts.",
            deliverables: "Software Requirements Specification (SRS), RBAC permission matrix, automated ingredient deduction rules, and daily revenue reporting layouts.",
            includeInCv: true
        },
        {
            id: "task",
            categories: ["fullstack"],
            tag: "ASP.NET Core MVC",
            year: "2026",
            title: "Enterprise Task & Workflow Manager",
            summary: "Multi-user productivity platform built on ASP.NET Core MVC and SQL Server via Entity Framework Core with status pipelines and deadline tracking.",
            stack: ["C#", "ASP.NET Core", "SQL Server"],
            repoUrl: "https://github.com/ManithSmos",
            problem: "Teams needed centralized task ownership, priority filtering, and persistent status tracking backed by an enterprise relational database.",
            architecture: "Built on ASP.NET Core MVC in C# using Entity Framework Core Code-First migrations connected to Microsoft SQL Server.",
            deliverables: "Full CRUD task lifecycle, server-side model validation, status filtering, and clean layered controller-service architecture.",
            includeInCv: true
        },
        {
            id: "laravel",
            categories: ["is", "fullstack"],
            tag: "Laravel & MySQL",
            year: "2026",
            title: "Inventory & Customer CRUD Platform",
            summary: "Full-stack stock control and CRM application designed to eliminate manual spreadsheet errors with automated stock-level validation.",
            stack: ["PHP / Laravel", "MySQL", "MVC Architecture"],
            repoUrl: "https://github.com/ManithSmos",
            problem: "Small retail operations required reliable stock tracking and customer purchase history without spreadsheet duplication.",
            architecture: "Engineered with PHP Laravel MVC, Eloquent ORM relationships, and normalized MySQL tables with foreign-key constraints.",
            deliverables: "Product catalog management, low-stock threshold alerts, customer directory, and structured validation rules.",
            includeInCv: true
        },
        {
            id: "consumables",
            categories: ["is"],
            tag: "IT Operations & Stock Control",
            year: "2026",
            title: "Office & Printer Consumables Stock Control System",
            summary: "Structured inventory valuation and pricing ledger for IT hardware consumables including Ricoh/Canon toners, OPC drums, and paper stock.",
            stack: ["Inventory Control", "Cost Valuation", "IT Asset Ops"],
            repoUrl: "https://github.com/ManithSmos",
            problem: "IT and office supply tracking lacked standardized unit pricing, part-level categorization, and reorder visibility.",
            architecture: "Structured multi-category stock control model tracking unit costs, retail margins, SKU classifications, and replenishment thresholds.",
            deliverables: "Automated price list workbook, consumable part categorization, and stock audit formulas.",
            includeInCv: true
        },
        {
            id: "flutter-api",
            categories: ["mobile", "fullstack"],
            tag: "Flutter & REST APIs",
            year: "2026",
            title: "Cross-Platform Mobile & API Client Suite",
            summary: "Mobile application modules built in Dart/Flutter integrated with backend REST endpoints verified via Postman and automated EmailJS workflows.",
            stack: ["Dart / Flutter", "Postman", "REST API", "EmailJS"],
            repoUrl: "https://github.com/ManithSmos",
            problem: "Needed responsive cross-platform mobile interfaces capable of consuming JSON APIs and dispatching client notifications reliably.",
            architecture: "Component-based Flutter widget tree wired to asynchronous HTTP services, tested with Postman collections and environment configs.",
            deliverables: "Responsive mobile screens, API integration layer, and automated form dispatch.",
            includeInCv: false
        },
        {
            id: "portfolio-deploy",
            categories: ["fullstack", "mobile"],
            tag: "CI/CD & Cloud Hosting",
            year: "2026",
            title: "Personal Developer Portfolio & CI/CD Pipeline",
            summary: "Zero-dependency web portfolio engineered with data-driven JavaScript rendering, Open Graph social cards, and automated GitHub-to-Vercel deployment.",
            stack: ["JavaScript ES6+", "GitHub", "Vercel CI/CD", "Open Graph"],
            repoUrl: "https://github.com/ManithSmos",
            problem: "Needed a fast, recruiter-ready portfolio optimized for mobile in-app browsers and automated cloud deployment.",
            architecture: "Static modular HTML/CSS/JS architecture connected via GitHub webhooks to Vercel edge hosting with custom OG metadata.",
            deliverables: "Interactive architecture blueprint, live technology search, printable CV generator, and custom social preview card.",
            includeInCv: false
        },
        {
            id: "aura",
            categories: ["fullstack"],
            tag: "E-Commerce Storefront",
            year: "2026",
            title: "AURA Fashion Boutique Platform",
            summary: "Responsive multi-brand apparel storefront featuring live search filtering, dynamic cart state, admin inventory controls, and QR checkout.",
            stack: ["JavaScript", "HTML5 / CSS3", "Admin Dashboard"],
            repoUrl: "https://github.com/ManithSmos",
            problem: "Needed a fast, mobile-ready multi-brand storefront with live filtering and streamlined checkout.",
            architecture: "Modular client-side state management for live search, category filtering, slide-out cart persistence, and admin inventory controls.",
            deliverables: "Responsive storefront UI, partner brand catalog, admin stock panel, and integrated QR checkout flow.",
            includeInCv: false
        },
        {
            id: "titan",
            categories: ["fullstack"],
            tag: "PHP & MySQL Commerce",
            year: "2026",
            title: "TITAN VELOCITY Sports E-Commerce",
            summary: "Dedicated sports equipment storefront backed by relational product catalogs, cart persistence, and integrated QR code payment workflows.",
            stack: ["PHP", "MySQL", "QR Checkout"],
            repoUrl: "https://github.com/ManithSmos",
            problem: "Required a database-driven sports gear storefront supporting dynamic inventory updates and instant digital payment confirmation.",
            architecture: "Server-rendered PHP and MySQL backend with session-backed shopping cart state and administrative product CRUD operations.",
            deliverables: "Product management dashboard, session cart engine, and QR code payment checkout.",
            includeInCv: false
        },
        {
            id: "bookstore",
            categories: ["is"],
            tag: "C# Console Architecture",
            year: "2026",
            title: "Modular Book Store Management System",
            summary: "Multi-file object-oriented C# inventory and point-of-sale engine supporting category filtering, real-time stock valuation, and sales ledgers.",
            stack: ["C# / .NET", "OOP Design", "Inventory Valuation"],
            repoUrl: "https://github.com/ManithSmos",
            problem: "Required a structured, multi-file C# application demonstrating clean object-oriented separation for inventory and sales.",
            architecture: "Separated domain models, repository storage, and menu controllers across modular C# class files.",
            deliverables: "Category filtering, real-time total inventory valuation, stock updates, and transaction summaries.",
            includeInCv: false
        }
    ],

    timeline: [
        {
            date: "2025 — Present",
            title: "Bachelor of Information Technology (Information Systems Focus)",
            description: "Comprehensive coursework and lab execution across Software Engineering, Relational Database Management, Computer Networking, Linux Administration, Cloud Computing, and Cybersecurity."
        },
        {
            date: "Core Objective",
            title: "IT Support & Junior Systems Analyst Readiness",
            description: "Focused on bridging end-user technical support with back-end database reliability—ensuring business systems stay secure, documented, and operational."
        }
    ]
};

document.addEventListener("DOMContentLoaded", () => {
    const html = document.documentElement;
    const themeToggle = document.getElementById("themeToggle");
    const sunIcon = document.getElementById("sunIcon");
    const moonIcon = document.getElementById("moonIcon");
    const toast = document.getElementById("toast");

    const applyTheme = (isDark) => {
        html.classList.toggle("dark", isDark);
        sunIcon.classList.toggle("hidden", isDark);
        moonIcon.classList.toggle("hidden", !isDark);
        localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
    };

    if (localStorage.getItem("portfolio-theme") === "dark") {
        applyTheme(true);
    }

    themeToggle.addEventListener("click", () => {
        applyTheme(!html.classList.contains("dark"));
    });

    const mobileMenuBtn = document.getElementById("mobileMenuBtn");
    const mobileDrawer = document.getElementById("mobileDrawer");

    mobileMenuBtn.addEventListener("click", () => {
        const isHidden = mobileDrawer.classList.toggle("hidden");
        mobileMenuBtn.setAttribute("aria-expanded", String(!isHidden));
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            mobileDrawer.classList.add("hidden");
            mobileMenuBtn.setAttribute("aria-expanded", "false");
        });
    });

    const navAnchors = document.querySelectorAll("#desktopNav a");
    const sections = Array.from(navAnchors)
        .map((a) => document.querySelector(a.getAttribute("href")))
        .filter(Boolean);

    const updateActiveNav = () => {
        const scrollPos = window.scrollY + 140;
        let currentId = "";
        sections.forEach((sec) => {
            if (sec.offsetTop <= scrollPos) {
                currentId = `#${sec.id}`;
            }
        });
        navAnchors.forEach((a) => {
            a.classList.toggle("active", a.getAttribute("href") === currentId);
        });
    };

    window.addEventListener("scroll", updateActiveNav, { passive: true });
    updateActiveNav();

    const showToast = (message) => {
        toast.textContent = message;
        toast.classList.remove("hidden");
        clearTimeout(window.__toastTimer);
        window.__toastTimer = setTimeout(() => {
            toast.classList.add("hidden");
        }, 2400);
    };

    const copyEmail = async () => {
        const email = PORTFOLIO_DATA.email;
        try {
            await navigator.clipboard.writeText(email);
            showToast(`Copied ${email}`);
        } catch {
            const tempInput = document.createElement("input");
            tempInput.value = email;
            document.body.appendChild(tempInput);
            tempInput.select();
            document.execCommand("copy");
            document.body.removeChild(tempInput);
            showToast(`Copied ${email}`);
        }
    };

    document.getElementById("copyEmailBtn").addEventListener("click", copyEmail);
    document.getElementById("heroCopyEmailBtn").addEventListener("click", copyEmail);

    const renderPillars = () => {
        const container = document.getElementById("pillarsGrid");
        container.innerHTML = PORTFOLIO_DATA.pillars.map((pillar) => `
            <article class="pillar-card">
                <div class="pillar-icon">${pillar.number}</div>
                <h3>${pillar.title}</h3>
                <p>${pillar.description}</p>
                <ul class="check-list">
                    ${pillar.points.map((pt) => `<li>${pt}</li>`).join("")}
                </ul>
            </article>
        `).join("");
    };

    const archDetailCard = document.getElementById("archDetailCard");
    const renderArchLayer = (layerKey) => {
        const layer = PORTFOLIO_DATA.architectureLayers[layerKey];
        if (!layer) return;
        archDetailCard.innerHTML = `
            <span class="eyebrow">${layer.eyebrow}</span>
            <h3>${layer.title}</h3>
            <p>${layer.summary}</p>
            <ul class="check-list">
                ${layer.standards.map((s) => `<li>${s}</li>`).join("")}
            </ul>
        `;
    };

    document.getElementById("archLayers").addEventListener("click", (e) => {
        const node = e.target.closest(".arch-node");
        if (!node) return;
        document.querySelectorAll(".arch-node").forEach((n) => n.classList.remove("active"));
        node.classList.add("active");
        renderArchLayer(node.dataset.layer);
    });

    let currentFilter = "all";
    let currentSearch = "";

    const renderProjects = () => {
        const grid = document.getElementById("projectsGrid");
        const query = currentSearch.toLowerCase();

        const filtered = PORTFOLIO_DATA.projects.filter((proj) => {
            const matchesCategory = currentFilter === "all" || proj.categories.includes(currentFilter);
            const searchableText = [
                proj.title,
                proj.summary,
                proj.tag,
                ...proj.stack
            ].join(" ").toLowerCase();
            const matchesSearch = !query || searchableText.includes(query);
            return matchesCategory && matchesSearch;
        });

        document.getElementById("projectCountMetric").textContent = `${PORTFOLIO_DATA.projects.length}+`;

        if (filtered.length === 0) {
            grid.innerHTML = `<div class="empty-state">No systems match "<strong>${currentSearch}</strong>" under this category. Try clearing your search filter.</div>`;
            return;
        }

        grid.innerHTML = filtered.map((proj) => `
            <article class="project-card">
                <div class="project-top">
                    <span class="project-tag">${proj.tag}</span>
                    <span class="project-year">${proj.year}</span>
                </div>
                <h3>${proj.title}</h3>
                <p>${proj.summary}</p>
                <div class="tech-row">
                    ${proj.stack.map((tech) => `<span>${tech}</span>`).join("")}
                </div>
                <button type="button" class="btn-link view-spec-btn" data-id="${proj.id}">Inspect Architecture →</button>
            </article>
        `).join("");
    };

    const renderTimeline = () => {
        const container = document.getElementById("timelineContainer");
        container.innerHTML = PORTFOLIO_DATA.timeline.map((item) => `
            <div class="timeline-item">
                <div class="timeline-marker"></div>
                <div class="timeline-content">
                    <span class="timeline-date">${item.date}</span>
                    <h3>${item.title}</h3>
                    <p>${item.description}</p>
                </div>
            </div>
        `).join("");
    };

    const renderCvProjects = () => {
        const cvSection = document.getElementById("cvProjectsSection");
        const featured = PORTFOLIO_DATA.projects.filter((p) => p.includeInCv);
        cvSection.innerHTML = `
            <h4>Key Projects</h4>
            ${featured.map((p) => `<p><strong>${p.title}:</strong> ${p.summary}</p>`).join("")}
        `;
    };

    renderPillars();
    renderArchLayer("presentation");
    renderProjects();
    renderTimeline();
    renderCvProjects();

    document.querySelectorAll(".filter-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            currentFilter = btn.dataset.filter;
            renderProjects();
        });
    });

    document.getElementById("projectSearch").addEventListener("input", (e) => {
        currentSearch = e.target.value.trim();
        renderProjects();
    });

    const projectModal = document.getElementById("projectModal");
    const modalCategory = document.getElementById("modalCategory");
    const modalTitle = document.getElementById("modalTitle");
    const modalBody = document.getElementById("modalBody");
    const modalRepoLink = document.getElementById("modalRepoLink");

    document.getElementById("projectsGrid").addEventListener("click", (e) => {
        const trigger = e.target.closest(".view-spec-btn");
        if (!trigger) return;

        const spec = PORTFOLIO_DATA.projects.find((p) => p.id === trigger.dataset.id);
        if (!spec) return;

        modalCategory.textContent = spec.tag;
        modalTitle.textContent = spec.title;
        modalRepoLink.href = spec.repoUrl || PORTFOLIO_DATA.github;
        modalBody.innerHTML = `
            <p><strong>Business Problem:</strong> ${spec.problem}</p>
            <p><strong>System Architecture:</strong> ${spec.architecture}</p>
            <p><strong>Key Deliverables:</strong> ${spec.deliverables}</p>
        `;
        projectModal.classList.remove("hidden");
    });

    const closeProject = () => projectModal.classList.add("hidden");
    document.getElementById("closeProjectModal").addEventListener("click", closeProject);
    document.getElementById("closeProjectFooterBtn").addEventListener("click", closeProject);
    document.getElementById("closeProjectBackdrop").addEventListener("click", closeProject);

    const resumeModal = document.getElementById("resumeModal");
    const openResume = () => resumeModal.classList.remove("hidden");
    const closeResume = () => resumeModal.classList.add("hidden");

    document.getElementById("openResumeBtn").addEventListener("click", openResume);
    document.getElementById("heroResumeBtn").addEventListener("click", openResume);
    document.getElementById("closeResumeModal").addEventListener("click", closeResume);
    document.getElementById("closeResumeBackdrop").addEventListener("click", closeResume);
    document.getElementById("printCvBtn").addEventListener("click", () => window.print());

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            closeProject();
            closeResume();
            mobileDrawer.classList.add("hidden");
        }
    });

    document.getElementById("contactForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("senderName").value.trim();
        const email = document.getElementById("senderEmail").value.trim();
        const message = document.getElementById("senderMessage").value.trim();
        const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
        window.location.href = `mailto:${PORTFOLIO_DATA.email}?subject=${subject}&body=${body}`;
    });
});