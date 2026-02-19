import { bootstrapApplication } from '@angular/platform-browser';
import { RouteReuseStrategy, provideRouter, withPreloading, PreloadAllModules } from '@angular/router';
import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular/standalone';

import { routes } from './app/app.routes';
import { AppComponent } from './app/app.component';
import { provideHttpClient } from '@angular/common/http';
import { importProvidersFrom } from '@angular/core';
import { IonicModule } from '@ionic/angular';

import { registerLocaleData } from '@angular/common';
import localeFr from '@angular/common/locales/fr';
import localeFrExtra from '@angular/common/locales/extra/fr';
import { ApplicationConfig } from '@angular/core';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';


bootstrapApplication(AppComponent, {
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    provideIonicAngular(),
    provideRouter(routes, withPreloading(PreloadAllModules)),
    provideHttpClient(),           // ← HttpClient pour standalone
    importProvidersFrom(IonicModule.forRoot()),
     provideRouter(routes),
    provideAnimationsAsync()
    
  ],
}).catch(err => console.error(err));

export const appConfig: ApplicationConfig = {
  providers: [
   
  ]

} // Enregistrez la locale française
registerLocaleData(localeFr, 'fr', localeFrExtra);

bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));
