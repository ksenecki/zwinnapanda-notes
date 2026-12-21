import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */
const sidebars: SidebarsConfig = {
  handbookSidebar: [
    {
      type: 'category',
      label: 'Start Here',
      items: [
        'start-here/about-these-notes',
        'start-here/how-to-use-this-handbook',
      ],
    },
    {
      type: 'category',
      label: 'Quotes & Inspiration',
      items: ['quotes-inspiration/quotes'],
    },
    {
      type: 'category',
      label: 'Agile',
      items: [
        'agile/comic-agile',
        'agile/let-it-flow',
        'agile/agile-vs-lean',
        'agile/agile-manifesto',
        'agile/scrum',
        'agile/kanban',
        'agile/kanban-metrics',
        'agile/kanban-plus-scrum',
        'agile/swarming',
        'agile/agile-fluency-model',
        'agile/real-world-agility',
        'agile/agile-delusions',
        'agile/definition-of-ready-done',
      ],
    },
    {
      type: 'category',
      label: 'Product, Discovery & Design',
      items: [
        'product-discovery-design/product-management-vacuum',
        'product-discovery-design/guiding-framework',
        'product-discovery-design/jobs-to-be-done',
        'product-discovery-design/blue-ocean-strategy',
        'product-discovery-design/porters-five-forces',
        'product-discovery-design/design-thinking',
        'product-discovery-design/customer-journey-map',
        'product-discovery-design/heart-framework',
        'product-discovery-design/binstack',
        'product-discovery-design/opportunity-solution-tree',
        'product-discovery-design/impact-mapping',
        'product-discovery-design/story-mapping',
        'product-discovery-design/domain-driven-design',
        'product-discovery-design/swot-smart-invest',
        'product-discovery-design/user-stories',
      ],
    },
    {
      type: 'category',
      label: 'Prioritization, Estimation & Roadmaps',
      items: [
        'prioritization-estimation-roadmaps/moscow',
        'prioritization-estimation-roadmaps/rice',
        'prioritization-estimation-roadmaps/kano',
        'prioritization-estimation-roadmaps/buy-a-feature',
        'prioritization-estimation-roadmaps/eisenhower-matrix',
        'prioritization-estimation-roadmaps/effort-vs-impact',
        'prioritization-estimation-roadmaps/roles-on-the-radar',
        'prioritization-estimation-roadmaps/wade-matrix',
        'prioritization-estimation-roadmaps/value-effort',
        'prioritization-estimation-roadmaps/opportunity-scoring',
        'prioritization-estimation-roadmaps/story-points',
        'prioritization-estimation-roadmaps/expert-judgment',
        'prioritization-estimation-roadmaps/planning-poker',
        'prioritization-estimation-roadmaps/stakeholder-survey',
        'prioritization-estimation-roadmaps/bottom-up-composite',
        'prioritization-estimation-roadmaps/estimates',
        'prioritization-estimation-roadmaps/goal-oriented-roadmap',
        'prioritization-estimation-roadmaps/outcome-based-product-release-roadmap',
        'prioritization-estimation-roadmaps/now-next-later',
      ],
    },
    {
      type: 'category',
      label: 'Leadership, Coaching & Communication',
      items: [
        'leadership-coaching-communication/feedback',
        'leadership-coaching-communication/self-evaluation',
        'leadership-coaching-communication/coaching-conversation',
        'leadership-coaching-communication/prep-framework',
        'leadership-coaching-communication/three-two-one-speaking-framework',
        'leadership-coaching-communication/how-to-win-friends-and-influence-people',
        'leadership-coaching-communication/match-conversation-framework',
        'leadership-coaching-communication/intent-based-leadership',
        'leadership-coaching-communication/shackleton-crisis-resistant-leadership',
        'leadership-coaching-communication/scarf',
        'leadership-coaching-communication/collaboration-debt',
        'leadership-coaching-communication/petals',
        'leadership-coaching-communication/pinks-motivation-drivers',
        'leadership-coaching-communication/coveys-circle-of-influence',
        'leadership-coaching-communication/change-your-questions',
        'leadership-coaching-communication/self-coaching-questions',
        'leadership-coaching-communication/underperformance-questions',
        'leadership-coaching-communication/vuca',
        'leadership-coaching-communication/glasls-conflict-escalation-ladder',
        'leadership-coaching-communication/multipliers-liz-wiseman',
      ],
    },
    {
      type: 'category',
      label: 'Teams, Culture & Organizations',
      items: [
        'teams-culture-organizations/drama-triangle',
        'teams-culture-organizations/link-your-brain-with-others',
        'teams-culture-organizations/conings-model',
        'teams-culture-organizations/tuckmans-stages-of-group-development',
        'teams-culture-organizations/herons-facilitation-modes',
        'teams-culture-organizations/lencionis-team-dysfunctions',
        'teams-culture-organizations/greens-trust-equation',
        'teams-culture-organizations/schwarzs-team-effectiveness-model',
        'teams-culture-organizations/de-simplifying-mindset-and-cultural-change',
        'teams-culture-organizations/ocai-model',
        'teams-culture-organizations/competing-values-framework',
      ],
    },
    {
      type: 'category',
      label: 'Metrics, Evidence & Improvement',
      items: [
        'metrics-evidence-improvement/aarrr-pirate-metrics',
        'metrics-evidence-improvement/evidence-based-management',
        'metrics-evidence-improvement/metrics-tips',
        'metrics-evidence-improvement/product-metrics',
        'metrics-evidence-improvement/process-metrics',
        'metrics-evidence-improvement/team-metrics',
        'metrics-evidence-improvement/quality-metrics',
        'metrics-evidence-improvement/dora',
        'metrics-evidence-improvement/leading-vs-lagging-metrics',
        'metrics-evidence-improvement/plan-do-study-act',
        'metrics-evidence-improvement/okrs',
        'metrics-evidence-improvement/kpis',
        'metrics-evidence-improvement/roi',
        'metrics-evidence-improvement/rate-of-return',
      ],
    },
    {
      type: 'category',
      label: 'Project Management Tools',
      items: [
        'project-management-tools/risk-management',
        'project-management-tools/value-stream-mapping',
        'project-management-tools/prince2',
        'project-management-tools/adkar',
        'project-management-tools/clarc',
        'project-management-tools/winnie-the-pooh-management-school',
        'project-management-tools/winnie-the-pooh-and-problem-solving',
        'project-management-tools/rules-for-delivering-impossible-projects',
      ],
    },
    {
      type: 'category',
      label: 'Assessments',
      items: [
        'assessments/agile-assessment',
        'assessments/scrum-assessment',
      ],
    },
    ],
};

export default sidebars;
