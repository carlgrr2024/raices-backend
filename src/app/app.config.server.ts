import { mergeApplicationConfig, ApplicationConfig } from '@angular/core';
import { provideServerRendering, withRoutes } from '@angular/ssr';
import { appConfig } from './app.config';
import { serverRoutes } from './app.routes.server';

// ⭐ IMPORTAR HTTP CLIENT TAMBIÉN AQUÍ
import { provideHttpClient } from '@angular/common/http';

const serverConfig: ApplicationConfig = {
  providers: [
    provideServerRendering(withRoutes(serverRoutes)),

    // ⭐ Para que SSR también pueda hacer peticiones HTTP si lo necesitas
    provideHttpClient()
  ]
};

export const config = mergeApplicationConfig(appConfig, serverConfig);
