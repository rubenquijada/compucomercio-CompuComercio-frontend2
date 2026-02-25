import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';

import { rutas } from './aplicacion.rutas';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';

export const aplicacionConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(rutas),
    provideAnimationsAsync(),
    provideClientHydration(withEventReplay())
  ]
};
