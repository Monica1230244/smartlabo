export interface TestRequest {
  id: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  testType: string;
  sampleDescription: string;
  standard: string;
  status: 'pending' | 'in-progress' | 'completed' | 'cancelled';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  createdAt: Date;
  updatedAt: Date;
  attachments: string[];
  estimatedCost?: number;
  requestedDeliveryDate?: Date;
  actualDeliveryDate?: Date;
  assignedTechnician?: string;
  notes?: string;
}

export interface TestRequestCreate {
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  testType: string;
  sampleDescription: string;
  standard: string;
  priority?: 'low' | 'medium' | 'high' | 'urgent';
  attachments?: File[];
  estimatedCost?: number;
  requestedDeliveryDate?: Date;
  notes?: string;
}
