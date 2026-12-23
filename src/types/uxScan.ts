export type AuditStatus = 'followed' | 'partial' | 'missed';
export type AuditKind = 'pillar' | 'law';

export interface AuditedPrinciple {
  id: string;
  kind: AuditKind;
  name: string;
  categoryLabel: string;
  status: AuditStatus;
  observation: string;
  recommendation: string;
}

export interface UxScanResult {
  isValidInterface: boolean;
  pageType: string;
  summary: string;
  overallScore: number;
  followedCount: number;
  partialCount: number;
  missedCount: number;
  totalCount: number;
  principles: AuditedPrinciple[];
  topFixes: string[];
  detectedDetails?: string[];
  nonUiNotice?: string;
  sourceType?: 'image' | 'url';
  scannedUrl?: string;
}
