export interface CaseStudy {
  slug: string;
  title: string;
  client: string;
  industry: string;
  shortDesc: string; // Used for cards
  metrics: { label: string; value: string }[];
  challenge: string;
  solution: string;
  results: string[];
  techStack: string[];
  codeSnippet?: string; // Optional: Show off the logic
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "techpoint-real-estate",
    title: "TechPoint: Lead Orchestration",
    client: "TechPoint CRM",
    industry: "Real Estate",
    shortDesc: "Eliminating manual lead tracking with a 24/7 automated distribution engine.",
    metrics: [
      { label: "Response Time", value: "< 1 Min" },
      { label: "Conversion", value: "+35%" },
      { label: "Time Saved", value: "15hr/wk" }
    ],
    challenge: "Leads were scattered across WhatsApp, email, and sheets. Response times took 4+ hours, causing high lead leakage.",
    solution: "A MERN-stack central 'Brain' that uses webhooks to capture leads and BullMQ to assign them instantly via Round-Robin logic.",
    results: [
      "Zero lead loss in the first 6 months",
      "Instant WhatsApp notifications to agents",
      "Automated PDF brochure delivery to leads"
    ],
    techStack: ["Next.js", "Node.js", "MongoDB", "Twilio", "BullMQ"],
    codeSnippet: `// Lead distribution logic
const assignLead = async (lead) => {
  const agent = await getNextAgentInQueue();
  await notifyAgent(agent.phone, lead);
  return { assignedTo: agent.id };
};`
  },
  // Add more objects here for other projects...
];