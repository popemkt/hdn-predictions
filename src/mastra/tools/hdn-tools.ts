import { createTool } from '@mastra/core/tools';
import { z } from 'zod';
import type { HdnApplication, AttentionScenario, ProcessingMetrics } from '../../types/hdn.js';

// Simulated data store — swap with real API/DB later
const sampleApplications: HdnApplication[] = [
  {
    id: 'HDN-2024-001',
    applicantName: 'Jan de Vries',
    loanAmount: 350000,
    loanType: 'mortgage',
    propertyValue: 400000,
    ltv: 87.5,
    employmentType: 'employed',
    annualIncome: 65000,
    existingDebts: 12000,
    creditScore: 720,
    submittedAt: '2024-12-01T10:00:00Z',
    status: 'pending',
  },
  {
    id: 'HDN-2024-002',
    applicantName: 'Maria Jansen',
    loanAmount: 280000,
    loanType: 'refinance',
    propertyValue: 320000,
    ltv: 87.5,
    employmentType: 'self_employed',
    annualIncome: 55000,
    existingDebts: 45000,
    submittedAt: '2024-12-02T14:30:00Z',
    status: 'in_review',
  },
  {
    id: 'HDN-2024-003',
    applicantName: 'Pieter van den Berg',
    loanAmount: 500000,
    loanType: 'mortgage',
    propertyValue: 480000,
    ltv: 104.2,
    employmentType: 'employed',
    annualIncome: 95000,
    existingDebts: 5000,
    creditScore: 680,
    submittedAt: '2024-12-03T09:15:00Z',
    status: 'pending',
  },
];

const sampleScenarios: AttentionScenario[] = [
  {
    id: 'SCEN-001',
    category: 'LTV Risk',
    description: 'Loan-to-value ratio exceeds 100%. The applicant is requesting more than the property is worth, which is an NHG/toetsing concern.',
    severity: 'critical',
    triggerConditions: 'LTV > 100%',
  },
  {
    id: 'SCEN-002',
    category: 'Income Verification',
    description: 'Self-employed applicants require additional income verification (3 years of tax returns, accountant statement).',
    severity: 'high',
    triggerConditions: 'employmentType == self_employed',
  },
  {
    id: 'SCEN-003',
    category: 'Debt-to-Income',
    description: 'Existing debt obligations exceed 30% of annual income. Extra scrutiny needed on repayment capacity.',
    severity: 'high',
    triggerConditions: 'existingDebts / annualIncome > 0.30',
  },
  {
    id: 'SCEN-004',
    category: 'High LTV',
    description: 'LTV between 90-100% requires NHG (Nationale Hypotheek Garantie) eligibility check.',
    severity: 'medium',
    triggerConditions: 'LTV between 90% and 100%',
  },
  {
    id: 'SCEN-005',
    category: 'Credit Score',
    description: 'Credit score below 700 may indicate higher risk. Review BKR registration details.',
    severity: 'medium',
    triggerConditions: 'creditScore < 700',
  },
];

export const getApplication = createTool({
  id: 'get-hdn-application',
  description: 'Retrieve an HDN mortgage application by ID. Use this to get details about a specific application.',
  inputSchema: z.object({
    applicationId: z.string().describe('The HDN application ID, e.g. HDN-2024-001'),
  }),
  outputSchema: z.object({
    application: z.any().nullable(),
    found: z.boolean(),
  }),
  execute: async ({ applicationId }) => {
    const app = sampleApplications.find(a => a.id === applicationId) ?? null;
    return { application: app, found: app !== null };
  },
});

export const listApplications = createTool({
  id: 'list-hdn-applications',
  description: 'List all pending/in-review HDN mortgage applications. Use this to see what applications need underwriter attention.',
  inputSchema: z.object({
    status: z
      .enum(['pending', 'in_review', 'approved', 'rejected', 'all'])
      .default('all')
      .describe('Filter by application status'),
  }),
  outputSchema: z.object({
    applications: z.array(z.any()),
    count: z.number(),
  }),
  execute: async ({ status }) => {
    const filtered = status === 'all'
      ? sampleApplications
      : sampleApplications.filter(a => a.status === status);
    return { applications: filtered, count: filtered.length };
  },
});

export const getAttentionScenarios = createTool({
  id: 'get-attention-scenarios',
  description: 'Retrieve attention scenarios from the memory bank that match an application profile. These are known risk patterns and things underwriters should pay attention to.',
  inputSchema: z.object({
    applicationId: z.string().describe('The HDN application ID to match scenarios against'),
  }),
  outputSchema: z.object({
    matchedScenarios: z.array(z.any()),
    applicationId: z.string(),
  }),
  execute: async ({ applicationId }) => {
    const app = sampleApplications.find(a => a.id === applicationId);
    if (!app) return { matchedScenarios: [], applicationId };

    const matched = sampleScenarios.filter(scenario => {
      if (scenario.id === 'SCEN-001' && app.ltv > 100) return true;
      if (scenario.id === 'SCEN-002' && app.employmentType === 'self_employed') return true;
      if (scenario.id === 'SCEN-003' && app.existingDebts / app.annualIncome > 0.30) return true;
      if (scenario.id === 'SCEN-004' && app.ltv >= 90 && app.ltv <= 100) return true;
      if (scenario.id === 'SCEN-005' && app.creditScore !== undefined && app.creditScore < 700) return true;
      return false;
    });

    return { matchedScenarios: matched, applicationId };
  },
});

export const getProcessingMetrics = createTool({
  id: 'get-processing-metrics',
  description: 'Get processing metrics for an application: estimated lead time, similar application stats, approval rates.',
  inputSchema: z.object({
    applicationId: z.string().describe('The HDN application ID'),
  }),
  outputSchema: z.object({
    metrics: z.any().nullable(),
  }),
  execute: async ({ applicationId }) => {
    const app = sampleApplications.find(a => a.id === applicationId);
    if (!app) return { metrics: null };

    // Simulated metrics — replace with real API
    const baseTime = app.employmentType === 'self_employed' ? 12 : 7;
    const ltvPenalty = app.ltv > 100 ? 5 : app.ltv > 90 ? 3 : 0;
    const debtPenalty = app.existingDebts / app.annualIncome > 0.30 ? 3 : 0;

    const metrics: ProcessingMetrics = {
      applicationId,
      estimatedLeadTimeDays: baseTime + ltvPenalty + debtPenalty,
      similarApplicationsCount: Math.floor(Math.random() * 50) + 10,
      averageProcessingTimeDays: baseTime + 2,
      approvalRate: app.ltv > 100 ? 0.45 : app.ltv > 90 ? 0.72 : 0.89,
    };

    return { metrics };
  },
});

export const hdnTools = {
  getApplication,
  listApplications,
  getAttentionScenarios,
  getProcessingMetrics,
};
