import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { enableProdMode } from '@angular/core';
import { AppModule } from './app/app.module';

// Enable production mode if needed. This flag can be toggled via environment.
// In this example we always bootstrap in development mode.

platformBrowserDynamic()
  .bootstrapModule(AppModule)
  .catch(err => console.error(err));