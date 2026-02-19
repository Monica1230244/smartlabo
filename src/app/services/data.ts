import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay, map } from 'rxjs/operators';

export interface TestData {
  id: string;
  client: string;
  sample: string;
  testType: string;
  status: 'pending' | 'in-progress' | 'completed' | 'approved';
  results: any[];
  createdDate: Date;
  completedDate?: Date;
}

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private testsSubject = new BehaviorSubject<TestData[]>(this.generateMockData());
  public tests$ = this.testsSubject.asObservable();

  constructor() {}

  private generateMockData(): TestData[] {
    return [
      {
        id: 'TEST-001',
        client: 'Laboratoire Alpha',
        sample: 'Échantillon A123',
        testType: 'Analyse Chimique',
        status: 'completed',
        results: [{ parameter: 'pH', value: 7.2, unit: '' }],
        createdDate: new Date('2024-01-15'),
        completedDate: new Date('2024-01-16')
      },
      {
        id: 'TEST-002',
        client: 'Industrie Beta',
        sample: 'Échantillon B456',
        testType: 'Test Mécanique',
        status: 'in-progress',
        results: [],
        createdDate: new Date('2024-01-16')
      }
    ];
  }

  getTests(): Observable<TestData[]> {
    return this.tests$;
  }

  getTestById(id: string): Observable<TestData | undefined> {
    return this.tests$.pipe(
      map(tests => tests.find(test => test.id === id))
    );
  }

  createTest(testData: Partial<TestData>): Observable<TestData> {
    const newTest: TestData = {
      id: `TEST-${Date.now()}`,
      ...testData,
      createdDate: new Date(),
      status: 'pending'
    } as TestData;

    const currentTests = this.testsSubject.value;
    this.testsSubject.next([...currentTests, newTest]);
    
    return of(newTest).pipe(delay(500));
  }

  updateTest(id: string, updates: Partial<TestData>): Observable<TestData> {
    const currentTests = this.testsSubject.value;
    const index = currentTests.findIndex(test => test.id === id);
    
    if (index === -1) {
      throw new Error('Test non trouvé');
    }

    const updatedTest = { ...currentTests[index], ...updates };
    const newTests = [...currentTests];
    newTests[index] = updatedTest;
    
    this.testsSubject.next(newTests);
    return of(updatedTest).pipe(delay(500));
  }

  deleteTest(id: string): Observable<boolean> {
    const currentTests = this.testsSubject.value;
    const filteredTests = currentTests.filter(test => test.id !== id);
    
    this.testsSubject.next(filteredTests);
    return of(true).pipe(delay(500));
  }

  getTestsByStatus(status: string): Observable<TestData[]> {
    return this.tests$.pipe(
      map(tests => tests.filter(test => test.status === status))
    );
  }

  getTestsByClient(client: string): Observable<TestData[]> {
    return this.tests$.pipe(
      map(tests => tests.filter(test => test.client.toLowerCase().includes(client.toLowerCase())))
    );
  }

  // Méthodes pour les statistiques
  getTestStatistics(): Observable<any> {
    return this.tests$.pipe(
      map(tests => {
        const total = tests.length;
        const byStatus = tests.reduce((acc, test) => {
          acc[test.status] = (acc[test.status] || 0) + 1;
          return acc;
        }, {} as Record<string, number>);

        const thisMonth = tests.filter(test => {
          const now = new Date();
          const testDate = new Date(test.createdDate);
          return testDate.getMonth() === now.getMonth() && testDate.getFullYear() === now.getFullYear();
        }).length;

        return {
          total,
          byStatus,
          thisMonth,
          completionRate: total > 0 ? (byStatus['completed'] || 0) / total * 100 : 0
        };
      })
    );
  }
}