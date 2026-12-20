/*
 * ─────────────────────────────────────────────────────────────
 *  Portfolio content: the ONLY file you need to edit.
 * ─────────────────────────────────────────────────────────────
 *  Everything on the site is built from this file at build time.
 *
 *  Turning on future work later (nothing below needs code changes):
 *   • New field of work (RAG, DevOps, full-stack…): set `visible: true`
 *     on its entry in `domains`, then tag projects with its id.
 *   • Freelance: fill `services.items`, set `services.enabled = true`,
 *     and set `enabled: true` on the 'services' entry in `sections`.
 *   • New roadmap track: set `visible: true` on it in `roadmaps`.
 *   • Flagship projects: set `flagship: true` on the ones to show first.
 *   • Extra resume: add a line to `site.resumes` and drop the PDF in /public.
 *
 *  Text fields accept **bold** for emphasis.
 */

// ── Types ─────────────────────────────────────────────────────
export type DomainId =
    | 'zk' | 'smart-contracts' | 'protocol'
    | 'rag' | 'devops' | 'fullstack' | 'freelance';

export interface Domain { id: DomainId; label: string; visible: boolean }
export interface Section { id: SectionId; title: string; nav: string; enabled: boolean }
import type { LogoId } from './logos';

export type SectionId = 'about' | 'experience' | 'projects' | 'services' | 'skills' | 'roadmap' | 'contact';

export interface Project {
    title: string;
    date: string;
    domains: DomainId[];
    summary: string;
    highlights: string[];
    stack: string[];
    repo?: string;
    live?: string;
    featured?: boolean; // full-width card
    flagship?: boolean; // shown in the default "Flagships" view; keep it a mix across fields
    visible?: boolean; // default true
}

export interface Hackathon { name: string; org: string; date: string; desc: string; result: string }
export interface Experience {
    role: string; org: string; orgUrl?: string; start: string; end: string | null;
    meta: string[]; points: string[]; stack: string[];
    logo?: 'cubane'; // key in LOGOS, Experience.astro
}
export interface SkillGroup { group: string; short: string; domains: DomainId[]; core: string[]; more: string[]; logos?: LogoId[]; visible?: boolean } // logos: 2-4 ids from data/logos.ts
export interface Cert { title: string; issuer: string; date: string; url?: string }
export type PhaseStatus = 'done' | 'ongoing' | 'upcoming';
export interface Roadmap { track: string; short: string; domain: DomainId; visible: boolean; phases: { title: string; desc: string; status: PhaseStatus }[] }
export interface Service { title: string; desc: string; domains: DomainId[]; includes: string[] }

// ── Content ───────────────────────────────────────────────────
export const site = {
    title: 'Arush Singh · Protocol & ZK Engineer',
    description: 'Arush Singh: Protocol & Zero-Knowledge engineer and smart contract developer. Projects, experience, skills and roadmap.',
    issue: '04',
    resumes: [
        { label: 'Smart Contract Developer', file: '/sc_dev_cv.pdf' },
        { label: 'Protocol & ZK Engineer', file: '/protocol_zk_eng_cv.pdf' }
        // { label: 'Software Engineer', file: '/cs_intern_resume.pdf' },
    ]
};

export const domains: Domain[] = [
    { id: 'zk', label: 'Zero-Knowledge', visible: true },
    { id: 'smart-contracts', label: 'Smart Contracts', visible: true },
    { id: 'protocol', label: 'Protocol', visible: true },
    // Coming later: flip `visible` when there's work to show.
    { id: 'rag', label: 'Data & RAG', visible: false },
    { id: 'devops', label: 'DevOps', visible: false },
    { id: 'fullstack', label: 'Full-Stack', visible: false },
    { id: 'freelance', label: 'Freelance', visible: false }
];

// Order here = order on the page.
export const sections: Section[] = [
    { id: 'about', title: 'About', nav: 'About', enabled: true },
    { id: 'experience', title: 'Experience', nav: 'Experience', enabled: true },
    { id: 'projects', title: 'Projects', nav: 'Projects', enabled: true },
    { id: 'services', title: 'Services', nav: 'Services', enabled: false },
    { id: 'skills', title: 'Skills & Certifications', nav: 'Skills', enabled: true },
    { id: 'roadmap', title: 'Roadmap', nav: 'Roadmap', enabled: true },
    { id: 'contact', title: 'Contact', nav: 'Contact', enabled: true }
];

export const profile = {
    name: 'Arush Singh',
    firstName: 'Arush',
    lastName: 'Singh',
    roles: ['Protocol & ZK Engineer', 'Smart Contract Developer'],
    intro: 'I build zero-knowledge circuits, protocol components and the smart contracts around them, and I test them until they hold.',
    about: [
        "I'm a protocol engineer at **Cubane**, where I work on core architecture across the zero-knowledge and consensus layers, alongside the Kosh wallet and the block explorer.",
        'I write circuits in **Noir** and **Circom**, verify them on-chain with Barretenberg and Groth16 verifiers, and build the Solidity around them: DeFi protocols, Chainlink automation and settlement logic.',
        'I care about correctness. My contracts ship with unit, fuzz and invariant tests, static analysis and CI, and usually reach 100% coverage.'
    ],
    location: 'New Delhi, India',
    education: {
        degree: "Bachelor's in Computer Applications",
        school: 'IGNOU',
        period: 'Aug 2023 – Feb 2027'
    },
    availability: 'Open to roles · On-site, hybrid or remote',
    offDuty: 'Off the clock: comics, films and a long watchlist.'
};

export const socials = [
    { id: 'github', label: 'GitHub', handle: '04arush', url: 'https://github.com/04arush' },
    { id: 'linkedin', label: 'LinkedIn', handle: '04arush', url: 'https://linkedin.com/in/04arush' },
    { id: 'x', label: 'X', handle: '04arush', url: 'https://x.com/04arush' },
    { id: 'telegram', label: 'Telegram', handle: 'grandpaarush', url: 'https://t.me/grandpaarush' },
    { id: 'email', label: 'Email', handle: '04arush@gmail.com', url: 'mailto:04arush@gmail.com' }
] as const;

export const experience: Experience[] = [
    {
        role: 'Protocol Engineer',
        org: 'Cubane',
        orgUrl: 'https://cubane.space',
        logo: 'cubane',
        start: 'Oct 2026',
        end: null,
        meta: ['Delhi, India', 'Hybrid', 'Part-time'],
        points: [
            "Building experimental versions of critical components in Cubane's core architecture across the zero-knowledge and consensus layers, working directly with the founders.",
            "Worked on Cubane's Kosh wallet and its browser extension, from protocol-level integrations through to the user-facing product.",
            "Built the frontend of Cubane's block explorer alongside the product and design teams."
        ],
        stack: ['Go', 'Python', 'TypeScript', 'Shell', 'Cloud']
    }
];

export const moreProjects = { url: 'https://github.com/04arush?tab=repositories', label: 'More on GitHub' };

export const projects: Project[] = [
    {
        title: 'Proof of Solvency',
        date: 'Aug – Sep 2026',
        domains: ['zk', 'protocol'],
        flagship: true,
        featured: true,
        repo: 'https://github.com/04arush/ZK-Proof-of-Solvency',
        summary: "A custodian proves its reserves cover every user's balance, and each user can check they're included, without anyone's balance being revealed.",
        highlights: [
            'Noir circuit over a Merkle Sum Tree; sums are bound into every Poseidon node hash.',
            'Range-checks balances to [0, 2^64), closing the negative-balance trick that hides a deficit.',
            'On-chain UltraHonk verification with **100% line, function and branch coverage**.'
        ],
        stack: ['Noir', 'Merkle Sum Trees', 'Poseidon', 'Barretenberg', 'Solidity', 'Foundry']
    },
    {
        title: 'Batch Auction Exchange',
        date: 'Oct 2026',
        domains: ['smart-contracts'],
        flagship: true,
        featured: true,
        repo: 'https://github.com/04arush/Batch-Auction-Exchange',
        summary: 'An on-chain exchange that collects signed orders per epoch and settles every trade at once, at one fair clearing price the contract computes itself.',
        highlights: [
            'Traders sign EIP-712 intents; a solver only supplies sorted orders, never the price.',
            'Settlement makes **no external calls**, removing reentrancy risk by design.',
            'Conservation checks, nonce burning and ERC-1271 wallet support.'
        ],
        stack: ['Solidity', 'Foundry', 'OpenZeppelin', 'Slither', 'CI']
    },
    {
        title: 'ZK Undercollateralized Lending',
        date: 'Mar – Apr 2026',
        domains: ['zk', 'smart-contracts'],
        flagship: true,
        repo: 'https://github.com/04arush/ZK-Powered-Uncollateralized-Lending-Protocol',
        summary: 'Borrow with 50% collateral instead of 150% by proving your credit score and income clear the bar, without revealing either number.',
        highlights: [
            'Proofs generated in the browser with Noir and Barretenberg WASM, so private data never leaves the device.',
            '`borrow()` verifies the proof before any funds move.',
            '23 unit, fuzz and invariant tests, **128,000 random actions per invariant**.'
        ],
        stack: ['Noir', 'Barretenberg', 'Solidity', 'Foundry', 'Next.js']
    },
    {
        title: 'ZKVote',
        date: 'Sep 2026',
        domains: ['zk', 'smart-contracts'],
        repo: 'https://github.com/04arush/ZKVote',
        summary: 'Anonymous voting that can still be verified: nobody can see who voted for what, and nobody can vote twice.',
        highlights: [
            'A Circom circuit binds a Poseidon commitment to the vote and derives a per-proposal nullifier.',
            'Groth16 proofs are generated in the browser and verified on-chain.',
            'React front end with a Node.js and MySQL metadata API.'
        ],
        stack: ['Circom', 'Groth16', 'snarkjs', 'Poseidon', 'Solidity', 'React']
    },
    {
        title: 'Provably Fair Raffle',
        date: 'Mar 2026',
        domains: ['smart-contracts'],
        repo: 'https://github.com/04arush/Raffle-Contest',
        summary: 'A raffle that runs itself: no admin, a verifiably random winner, and an automatic reset after every round.',
        highlights: [
            'Chainlink VRF v2.5 picks the winner; Chainlink Automation triggers each draw.',
            'Chain-aware deploy scripts create, fund and register the VRF subscription.',
            'Deployed to Sepolia with unit and fuzz tests.'
        ],
        stack: ['Solidity', 'Foundry', 'Chainlink VRF', 'Chainlink Automation']
    },
    {
        title: 'StreamProof',
        date: 'Sep 2026',
        domains: ['zk', 'protocol'],
        repo: 'https://github.com/04arush/StreamProof',
        summary: "Artists prove which royalty tier they've reached from their stream counts, without exposing the underlying streaming data.",
        highlights: [
            'Streaming data is committed as a Merkle root per track.',
            'A Noir circuit proves Merkle inclusion plus a threshold, verified on-chain via UltraHonk.',
            'Built at ETHOnline 2026.'
        ],
        stack: ['Noir', 'Poseidon2', 'Barretenberg', 'ENSv2', 'Privy']
    }
];

export const hackathons: Hackathon[] = [
    {
        name: 'ETHOnline 2026',
        org: 'ETHGlobal',
        date: 'Sep 2026',
        desc: 'Built **StreamProof**, a private royalty-tier verification protocol with a Noir circuit verified on-chain via UltraHonk on Arc Testnet.',
        result: 'Participation Award'
    },
    {
        name: 'Frostbyte Hackathon',
        org: 'Devpost',
        date: 'Mar 2026',
        desc: 'Qualified with an automated **Employee Payroll Manager** on Chainlink Automation, then reached the finale with the **ZK lending protocol**.',
        result: 'Finalist'
    }
];

export const skills: SkillGroup[] = [
    {
        group: 'Protocol, ZK & Cryptography',
        short: 'Protocol & ZK',
        logos: ['rust', 'go', 'noir'],
        domains: ['zk', 'protocol'],
        core: ['Rust', 'Go', 'Noir', 'Cosmos SDK'],
        more: ['Circom', 'Barretenberg / UltraHonk', 'Groth16', 'arkworks', 'STARKs', 'PLONK', 'zkVMs', 'Tokio', 'Alloy', 'Consensus', 'Merkle Sum Trees', 'Poseidon / Pedersen', 'P2P networking']
    },
    {
        group: 'Smart Contracts & Blockchain',
        short: 'Smart Contracts',
        logos: ['solidity', 'foundry'],
        domains: ['smart-contracts'],
        core: ['Solidity', 'Foundry', 'TypeScript'],
        more: ['Viem / Wagmi', 'OpenZeppelin', 'Fuzz & invariant testing', 'Slither', 'Echidna', 'DeFi', 'Chainlink VRF / Automation', 'Tokenization']
    },
    {
        group: 'Data Science & ML',
        short: 'Data Science',
        logos: ['python', 'pytorch'],
        domains: ['rag'],
        core: ['Python', 'PyTorch', 'scikit-learn', 'SQL'],
        more: ['pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Statistics & probability', 'Model evaluation', 'FastAPI', 'Pydantic', 'REST APIs']
    },
    {
        group: 'DevOps & Cloud',
        short: 'DevOps',
        logos: ['docker', 'githubactions', 'kubernetes', 'aws'],
        domains: ['devops'],
        core: ['Docker', 'GitHub Actions', 'Linux', 'Bash'],
        more: ['Docker Compose', 'CI/CD pipelines', 'Networking', 'DNS / TLS', 'nginx', 'systemd', 'SSH', 'Kubernetes', 'AWS']
    },
    {
        group: 'Languages & Tools',
        short: 'Tools',
        logos: ['typescript', 'linux', 'git', 'claude'],
        domains: ['fullstack'],
        core: ['TypeScript', 'Python', 'Linux / Shell', 'Git'],
        more: ['Claude Code', 'Codex', 'Node.js', 'React', 'Next.js', 'PostgreSQL', 'MongoDB', 'WebAssembly']
    }
];

export const certifications: Cert[] = [
    { title: 'Noir Programming & ZK Circuits', issuer: 'Cyfrin Updraft', date: 'Apr 2026', url: 'https://profiles.cyfrin.io/u/arush/achievements/noir-programming-and-zk-circuits' },
    { title: 'Fundamentals of Zero-Knowledge Proofs', issuer: 'Cyfrin Updraft', date: 'Mar 2026', url: 'https://profiles.cyfrin.io/u/arush/achievements/fundamentals-of-zero-knowledge-proofs' },
    { title: 'Advanced Foundry', issuer: 'Cyfrin Updraft', date: 'Mar 2026', url: 'https://profiles.cyfrin.io/u/arush/achievements/advanced-foundry' },
    { title: 'Foundry Fundamentals', issuer: 'Cyfrin Updraft', date: 'Mar 2026', url: 'https://profiles.cyfrin.io/u/arush/achievements/foundry' },
    { title: 'Rust Programming Basics', issuer: 'Cyfrin Updraft', date: 'Feb 2026', url: 'https://profiles.cyfrin.io/u/arush/achievements/rust-programming-basics' },
    { title: 'Solidity Smart Contract Development', issuer: 'Cyfrin Updraft', date: 'Jan 2026', url: 'https://profiles.cyfrin.io/u/arush/achievements/solidity' },
    { title: 'Blockchain Basics', issuer: 'Cyfrin Updraft', date: 'Dec 2025', url: 'https://profiles.cyfrin.io/u/arush/achievements/blockchain-basics' }
];

export const roadmaps: Roadmap[] = [
    {
        track: 'Smart Contract Development',
        short: 'Smart Contracts',
        domain: 'smart-contracts',
        visible: true,
        phases: [
            { title: 'Cryptography & EVM foundations', desc: 'Consensus mechanisms, digital signatures, hashing, Merkle trees and the EVM.', status: 'done' },
            { title: 'Solidity & Foundry', desc: 'Solidity, the Foundry framework, data structures, testing, Chainlink and OpenZeppelin.', status: 'done' },
            { title: 'DeFi & tokenization', desc: 'Token standards, upgradeability, AMMs, lending and collateral, liquidation and flash loans.', status: 'done' },
            { title: 'TypeScript & frontend integration', desc: 'TypeScript, Viem, Wagmi and asynchronous patterns.', status: 'done' },
            { title: 'Smart contract security', desc: 'Slither, Mythril, Aderyn, Echidna, common vulnerabilities and audit reports.', status: 'done' },
            { title: 'Data indexing & RPC backends', desc: 'Event logs, receipts, custom subgraphs, PostgreSQL and WebSocket streaming.', status: 'done' }
        ]
    },
    {
        track: 'Protocol & ZK Engineering',
        short: 'Protocol & ZK',
        domain: 'zk',
        visible: true,
        phases: [
            { title: 'Core cryptography & P2P networking', desc: 'Elliptic-curve cryptography, peer discovery, serialization and state verification trees.', status: 'done' },
            { title: 'Rust & P2P architecture', desc: 'Ownership, concurrency, async networking with Tokio, libp2p, mempools and Alloy.', status: 'done' },
            { title: 'Consensus & synchronization', desc: 'State transitions, block execution pipelines, client sync and reorgs.', status: 'done' },
            { title: 'SNARKs & STARKs', desc: 'Noir, Barretenberg, on-chain verification, Circom, Groth16 and scalar fields.', status: 'done' },
            { title: 'Go & Cosmos SDK', desc: 'Go, network daemons, the Cosmos SDK, CometBFT consensus and ABCI.', status: 'done' },
            { title: 'Bridges, arithmetic circuits & proving systems', desc: 'Bridge architectures, trusted vs trustless designs, IBC, R1CS, Plonkish and arkworks.', status: 'ongoing' },
            { title: 'zkVMs & recursive proofs', desc: 'zkVM architecture (RISC Zero, SP1), recursion and proof compression.', status: 'upcoming' }
        ]
    },
    {
        track: 'Decision Science & RAG Engineering',
        short: 'Data & RAG',
        domain: 'rag',
        visible: true,
        phases: [
            { title: 'Python for data', desc: 'pandas, NumPy, Matplotlib and Seaborn for analysis; Pydantic and FastAPI for services.', status: 'done' },
            { title: 'Statistics & probability', desc: 'Probability, distributions, sampling and statistical inference.', status: 'done' },
            { title: 'Machine learning', desc: 'scikit-learn, supervised and unsupervised models, validation and evaluation metrics.', status: 'done' },
            { title: 'Data structures & algorithms', desc: 'Arrays, hash maps, strings, sorting and searching, two pointers, sliding windows, trees, graphs and complexity.', status: 'ongoing' },
            { title: 'Experimentation & causal inference', desc: 'A/B test design, power analysis, hypothesis testing, and causal methods such as difference-in-differences.', status: 'upcoming' },
            { title: 'Forecasting & decision analytics', desc: 'Time-series forecasting, metric and KPI design, cost-benefit analysis and turning results into recommendations.', status: 'upcoming' },
            { title: 'LLM & embedding fundamentals', desc: 'Tokens, context windows, prompting and structured outputs; embeddings, cosine similarity and chunking strategies.', status: 'upcoming' },
            { title: 'Retrieval & vector search', desc: 'FAISS, Chroma and pgvector; BM25, hybrid search and reranking; recall@k, MRR and nDCG.', status: 'upcoming' },
            { title: 'RAG pipelines & evaluation', desc: 'LangChain pipelines, generation metrics, golden test sets, regression testing with pytest and failure analysis.', status: 'upcoming' },
            { title: 'Agents, security & observability', desc: 'Tool-calling agents, prompt injection defences, access control, and tracing with LangSmith and Langfuse.', status: 'upcoming' },
            { title: 'Deployment & LLMOps', desc: 'Docker, CI/CD, and FastAPI services on Azure or AWS, monitored for latency, cost and quality.', status: 'upcoming' }
        ]
    },
    {
        track: 'DevOps & Infrastructure',
        short: 'DevOps',
        domain: 'devops',
        visible: true,
        phases: [
            { title: 'Linux & networking', desc: 'Processes, systemd, permissions and Bash scripting; TCP/IP, DNS, HTTP and TLS, SSH, reverse proxies and load balancers.', status: 'done' },
            { title: 'Containers', desc: 'Docker multi-stage builds, image layers, Compose, registries, non-root images and health checks.', status: 'done' },
            { title: 'CI/CD', desc: 'GitHub Actions pipelines that test, build, scan and deploy, with secrets, environments, caching and matrix builds.', status: 'done' },
            { title: 'Cloud (AWS)', desc: 'IAM, VPC networking, EC2, ECS and Lambda, S3, managed databases and cost control.', status: 'ongoing' },
            { title: 'Infrastructure as Code', desc: 'Terraform state, modules and per-environment configuration.', status: 'upcoming' },
            { title: 'Kubernetes', desc: 'Pods, Deployments, Services, Ingress, ConfigMaps and Secrets, and Helm charts.', status: 'upcoming' },
            { title: 'Observability', desc: 'Prometheus, Grafana, Loki and OpenTelemetry; alerting and SLOs.', status: 'upcoming' },
            { title: 'Security & GitOps', desc: 'Vault and KMS secrets, Trivy scanning, least-privilege IAM, Argo CD, and blue/green and canary releases.', status: 'upcoming' }
        ]
    }
];

// Freelance offerings. Shown only when `enabled` is true AND the 'services' section is enabled.
export const services: { enabled: boolean; intro: string; items: Service[] } = {
    enabled: false,
    intro: 'Available for freelance work. Tell me what you are building.',
    items: [
        // { title: 'Smart contract development', desc: '…', domains: ['smart-contracts'], includes: ['Design', 'Tests', 'Deployment'] },
    ]
};

export const contact = {
    heading: "Let's build something together.",
    text: "Whether it's zero-knowledge architecture, smart contract security or a role you think I'd fit, send a message and I'll reply within a couple of days.",
    formAction: 'https://formspree.io/f/xrpeladp',
    formSubject: 'New message from 04arush.github.io'
};

// ── Derived helpers (used by components) ──────────────────────
const visibleDomainIds = new Set(domains.filter((d) => d.visible).map((d) => d.id));
export const isDomainVisible = (id: DomainId) => visibleDomainIds.has(id);
export const domainLabel = (id: DomainId) => domains.find((d) => d.id === id)?.label ?? id;

export const visibleProjects = projects.filter((p) => p.visible !== false && p.domains.some(isDomainVisible));
export const visibleSkills = skills.filter((s) => s.visible !== false && (s.core.length || s.more.length));
export const visibleRoadmaps = roadmaps.filter((r) => r.visible && r.phases.length);
export const currentRole = experience.find((e) => !e.end) ?? null;
export const enabledSections = sections.filter((s) =>
    s.enabled && (s.id !== 'services' || (services.enabled && services.items.length > 0)));

/** Escape-free **bold** → <b> for trusted content in this file. Also `code`. */
export const md = (s: string) =>
    s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
        .replace(/`(.+?)`/g, '<code>$1</code>');
