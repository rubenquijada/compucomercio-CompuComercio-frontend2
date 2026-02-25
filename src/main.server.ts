import { BootstrapContext, bootstrapApplication } from '@angular/platform-browser';
import { ComponentePrincipal } from './app/disposicion/principal';
import { config } from './app/nucleo/aplicacion.config.servidor';

const arranque = (context: BootstrapContext) =>
    bootstrapApplication(ComponentePrincipal, config, context);

export default arranque;
