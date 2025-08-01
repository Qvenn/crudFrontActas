import { ApplicationConfig, provideZoneChangeDetection,importProvidersFrom } from '@angular/core';
 
import { HttpClientModule } from '@angular/common/http';
import { routes } from './app.routes';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';

import { provideRouter, withComponentInputBinding } from '@angular/router';
export const appConfig: ApplicationConfig = {
  providers: [
    
    provideZoneChangeDetection({ eventCoalescing: true }), 
    provideRouter(routes,withComponentInputBinding()),
    provideAnimationsAsync(),
    importProvidersFrom(HttpClientModule)]
};
