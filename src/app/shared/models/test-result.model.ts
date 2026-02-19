export interface TestResult {
  id: string;
  sampleId: string;
  testType: string;
  results: {
    parameter: string;
    value: number | string;
    unit?: string;
    method?: string;
    uncertainty?: number;
    limit?: number;
    status: 'pass' | 'fail' | 'not-tested';
  }[];
  overallStatus: 'valid' | 'invalid' | 'pending' | 'inconclusive';
  testedBy: string;
  testedDate: Date;
  reviewedBy?: string;
  reviewDate?: Date;
  uncertainty?: number;
  comments?: string;
  equipmentUsed: string[];
  calibrationDate?: Date;
  environmentalConditions?: {
    temperature?: number;
    humidity?: number;
    pressure?: number;
  };
}

export interface TestResultCreate {
  sampleId: string;
  testType: string;
  results: {
    parameter: string;
    value: number | string;
    unit?: string;
    method?: string;
    uncertainty?: number;
    limit?: number;
    status: 'pass' | 'fail' | 'not-tested';
  }[];
  equipmentUsed: string[];
  environmentalConditions?: {
    temperature?: number;
    humidity?: number;
    pressure?: number;
  };
  comments?: string;
}
