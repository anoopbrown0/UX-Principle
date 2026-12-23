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

export interface DesignPrincipleSpot {
  name: string;
  category: string;
  howItApplies: string;
  takeaway: string;
}

export interface UxScanResult {
  isValidInterface: boolean;
  analysisMode?: 'ux-audit' | 'design-principles';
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
  designPrinciples?: DesignPrincipleSpot[];
  nonUiNotice?: string;
  sourceType?: 'image' | 'url';
  scannedUrl?: string;
  screenshotDataUrl?: string;
}
