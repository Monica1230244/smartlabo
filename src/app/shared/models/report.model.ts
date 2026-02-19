export interface Report {
  id: string;
  requestId: string;
  sampleId: string;
  reportNumber: string;
  issueDate: Date;
  validUntil?: Date;
  status: 'draft' | 'issued' | 'archived' | 'cancelled';
  pdfUrl?: string;
  signedBy?: string;
  signatureDate?: Date;
  approvedBy?: string;
  approvalDate?: Date;
  version: number;
  language: 'fr' | 'en';
  confidentiality: 'public' | 'internal' | 'confidential';
  distributionList: string[];
  summary: string;
  conclusions: string;
  recommendations?: string[];
  attachments: string[];
}

export interface ReportCreate {
  requestId: string;
  sampleId: string;
  language?: 'fr' | 'en';
  confidentiality?: 'public' | 'internal' | 'confidential';
  distributionList?: string[];
  summary: string;
  conclusions: string;
  recommendations?: string[];
}
