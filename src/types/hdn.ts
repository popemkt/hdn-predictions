export interface HdnApplication {
  id: string;
  applicantName: string;
  loanAmount: number;
  loanType: 'mortgage' | 'refinance' | 'second_mortgage';
  propertyValue: number;
  ltv: number; // loan-to-value ratio
  employmentType: 'employed' | 'self_employed' | 'retired' | 'unemployed';
  annualIncome: number;
  existingDebts: number;
  creditScore?: number;
  submittedAt: string;
  status: 'pending' | 'in_review' | 'approved' | 'rejected';
}

export interface AttentionScenario {
  id: string;
  category: string;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  triggerConditions: string;
}

export interface ProcessingMetrics {
  applicationId: string;
  estimatedLeadTimeDays: number;
  similarApplicationsCount: number;
  averageProcessingTimeDays: number;
  approvalRate: number;
}

export interface Prediction {
  applicationId: string;
  attentionPoints: string[];
  estimatedLeadTimeDays: number;
  riskLevel: 'low' | 'medium' | 'high';
  recommendation: string;
}
