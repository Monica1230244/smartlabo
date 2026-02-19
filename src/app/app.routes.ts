
// src/app/app-routing.module.ts
import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

export const routes: Routes = [
  { path: '',
     redirectTo: 'dashboard', 
     pathMatch: 'full' 
    },

  { path: 'login',
     loadComponent: () => import('./login/login.page').then(m => m.LoginPage)
     },


   {
    path: 'dashboard',
    loadComponent: () => import('./dashboard/dashboard.page').then(m => m.DashboardPage)
  },
  
   { path: 'test-request', 
    loadComponent: () => import('./test-request/test-request.page').then(m => m.TestRequestPage)
   },

  { path: 'sample-management', 
    loadComponent: () => import('./sample-management/sample-management.page').then(m => m.SampleManagementPage)
   },

  { path: 'test-results', 
    loadComponent: () => import('./test-results/test-results.page').then(m => m.TestResultsPage) 
  },

  { path: 'final-report', 
    loadComponent: () => import('./final-report/final-report.page').then(m => m.FinalReportPage)
   },

  { path: 'quality-tracking', 
    loadComponent: () => import('./quality-tracking/quality-tracking.page').then(m => m.QualityTrackingPage)
   },

   {
  path: 'profile',
  loadComponent: () => import('./profile/profile.page').then(m => m.ProfilePage)
},

  { path: 'admin',
     loadComponent: () => import('./admin/admin.page').then(m => m.AdminPage)
     },

     {
  path: 'reset-password',
  loadComponent: () => import('./reset-password/reset-password.page').then(m => m.ResetPasswordPage)
},

  { path: '**',
     redirectTo: 'login'
  },   {
    path: 'reset-password',
    loadComponent: () => import('./reset-password/reset-password.page').then( m => m.ResetPasswordPage)
  }
  // ← route wildcard (évite les blancs)
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }


  
