import { ApplicationConfig, mergeApplicationConfig } from '@angular/core';
import { provideServerRendering, withRoutes } from '@angular/ssr';

import { appConfig } from './app.config';
import { ssgRoutes } from './app.routes.ssg';

const ssgConfig: ApplicationConfig = {
  providers: [provideServerRendering(withRoutes(ssgRoutes))],
};

export const config = mergeApplicationConfig(appConfig, ssgConfig);
