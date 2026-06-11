import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { Configuration } from './openapi-client';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { ApiModule } from './openapi-client';
import { importProvidersFrom } from '@angular/core';
import { provideToastr } from 'ngx-toastr';
import { authInterceptor } from './interceptors/auth-interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(withInterceptors([authInterceptor])),
    provideToastr({
      positionClass: 'toast-bottom-right',
    }),
    importProvidersFrom(
      ApiModule.forRoot(() => {
        return new Configuration({
          basePath: 'https://294.cyrotech.ch',
        });
      }),
    ),
    importProvidersFrom(
      ApiModule.forRoot(() => {
        return new Configuration({
          basePath: 'https://294.cyrotech.ch',
        });
      }),
    ),
  ],
};
