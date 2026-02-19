export interface Sample {
  id: string;
  requestId: string;
  sampleCode: string;
  qrCode: string;
  description: string;
  status: 'received' | 'in-test' | 'completed' | 'rejected';
  receivedDate: Date;
  testStartDate?: Date;
  testEndDate?: Date;
  location: string;
  quantity?: number;
  unit?: string;
  condition: 'good' | 'damaged' | 'partial';
  storageRequirements?: string;
  handlingInstructions?: string;
  receivedBy: string;
  testedBy?: string;
  photos?: string[];
}

export interface SampleCreate {
  requestId: string;
  description: string;
  quantity?: number;
  unit?: string;
  condition: 'good' | 'damaged' | 'partial';
  storageRequirements?: string;
  handlingInstructions?: string;
  photos?: File[];
}
