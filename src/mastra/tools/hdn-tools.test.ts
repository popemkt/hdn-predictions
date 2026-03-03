import { describe, it, expect } from 'vitest';
import { getApplication, listApplications, getAttentionScenarios, getProcessingMetrics } from './hdn-tools.js';

describe('HDN Tools', () => {
  describe('getApplication', () => {
    it('returns an application when found', async () => {
      const result = await getApplication.execute({ applicationId: 'HDN-2024-001' });
      expect(result.found).toBe(true);
      expect(result.application).toBeDefined();
      expect(result.application.id).toBe('HDN-2024-001');
      expect(result.application.applicantName).toBe('Jan de Vries');
    });

    it('returns null when application not found', async () => {
      const result = await getApplication.execute({ applicationId: 'HDN-NONEXISTENT' });
      expect(result.found).toBe(false);
      expect(result.application).toBeNull();
    });
  });

  describe('listApplications', () => {
    it('returns all applications when status is all', async () => {
      const result = await listApplications.execute({ status: 'all' });
      expect(result.count).toBe(3);
      expect(result.applications).toHaveLength(3);
    });

    it('filters by status', async () => {
      const result = await listApplications.execute({ status: 'pending' });
      expect(result.count).toBe(2);
      expect(result.applications.every((a: any) => a.status === 'pending')).toBe(true);
    });

    it('returns empty for status with no matches', async () => {
      const result = await listApplications.execute({ status: 'approved' });
      expect(result.count).toBe(0);
      expect(result.applications).toHaveLength(0);
    });
  });

  describe('getAttentionScenarios', () => {
    it('matches LTV > 100% scenario for over-valued application', async () => {
      const result = await getAttentionScenarios.execute({ applicationId: 'HDN-2024-003' });
      expect(result.matchedScenarios.some((s: any) => s.id === 'SCEN-001')).toBe(true);
    });

    it('matches self-employed scenario', async () => {
      const result = await getAttentionScenarios.execute({ applicationId: 'HDN-2024-002' });
      expect(result.matchedScenarios.some((s: any) => s.id === 'SCEN-002')).toBe(true);
    });

    it('matches debt-to-income scenario for high-debt applicant', async () => {
      const result = await getAttentionScenarios.execute({ applicationId: 'HDN-2024-002' });
      // Maria has 45000 debt / 55000 income = 0.818 > 0.30
      expect(result.matchedScenarios.some((s: any) => s.id === 'SCEN-003')).toBe(true);
    });

    it('matches credit score scenario', async () => {
      const result = await getAttentionScenarios.execute({ applicationId: 'HDN-2024-003' });
      // Pieter has credit score 680 < 700
      expect(result.matchedScenarios.some((s: any) => s.id === 'SCEN-005')).toBe(true);
    });

    it('returns empty for unknown application', async () => {
      const result = await getAttentionScenarios.execute({ applicationId: 'UNKNOWN' });
      expect(result.matchedScenarios).toHaveLength(0);
    });
  });

  describe('getProcessingMetrics', () => {
    it('returns metrics for a valid application', async () => {
      const result = await getProcessingMetrics.execute({ applicationId: 'HDN-2024-001' });
      expect(result.metrics).toBeDefined();
      expect(result.metrics.applicationId).toBe('HDN-2024-001');
      expect(result.metrics.estimatedLeadTimeDays).toBeGreaterThan(0);
      expect(result.metrics.approvalRate).toBeGreaterThan(0);
      expect(result.metrics.approvalRate).toBeLessThanOrEqual(1);
    });

    it('returns higher lead time for self-employed', async () => {
      const selfEmployed = await getProcessingMetrics.execute({ applicationId: 'HDN-2024-002' });
      const employed = await getProcessingMetrics.execute({ applicationId: 'HDN-2024-001' });
      expect(selfEmployed.metrics.estimatedLeadTimeDays).toBeGreaterThan(
        employed.metrics.estimatedLeadTimeDays
      );
    });

    it('returns lower approval rate for LTV > 100%', async () => {
      const highLtv = await getProcessingMetrics.execute({ applicationId: 'HDN-2024-003' });
      const normalLtv = await getProcessingMetrics.execute({ applicationId: 'HDN-2024-001' });
      expect(highLtv.metrics.approvalRate).toBeLessThan(normalLtv.metrics.approvalRate);
    });

    it('returns null metrics for unknown application', async () => {
      const result = await getProcessingMetrics.execute({ applicationId: 'UNKNOWN' });
      expect(result.metrics).toBeNull();
    });
  });
});
