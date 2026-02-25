import { mergeApplicationConfig, ApplicationConfig } from '@angular/core';
import { provideServerRendering, withRoutes } from '@angular/ssr';
import { aplicacionConfig } from './aplicacion.config';
import { serverRoutes } from './aplicacion.rutas.servidor';

const configuracionServidor: ApplicationConfig = {
  providers: [
    provideServerRendering(withRoutes(serverRoutes))
  ]
};

export const config = mergeApplicationConfig(aplicacionConfig, configuracionServidor);
