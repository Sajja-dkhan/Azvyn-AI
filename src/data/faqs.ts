export interface FaqItem {
  question: string;
  answer: string;
}

export const homepageFaqs: FaqItem[] = [
  {
    question: "How much does AI automation cost?",
    answer:
      "It depends on scope. Most projects fall into a clear range once we understand your process. The free audit gives you a transparent estimate before you commit.",
  },
  {
    question: "How long does a project take?",
    answer:
      "Simple automations can go live in days. Larger systems with voice agents and CRM setup usually take a few weeks.",
  },
  {
    question: "Do I have to change the tools I already use?",
    answer:
      "No. We connect to what you already have, such as your CRM, calendar, email and WhatsApp, and only suggest changes when they clearly help.",
  },
  {
    question: "Will the AI sound robotic or make mistakes?",
    answer:
      "We design conversation flows, guardrails and human hand-off so the agent stays on topic and escalates when it should. We test thoroughly before launch.",
  },
  {
    question: "Who owns the workflows and accounts?",
    answer:
      "You do. Everything is built in your accounts or handed over with full documentation.",
  },
  {
    question: "Is my data secure?",
    answer:
      "We follow least-access practices, use secure credentials and only process the data a workflow needs.",
  },
  {
    question: "What support do you offer after launch?",
    answer:
      "We monitor, fix and improve your automations, either as a one-off handover or an ongoing partnership.",
  },
  {
    question: "What if automation is not right for us?",
    answer:
      "We will tell you honestly. The audit is free, and you keep the roadmap either way.",
  },
];
