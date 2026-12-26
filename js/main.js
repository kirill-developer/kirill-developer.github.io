import { initTheme } from './theme.js';
import { initInteractive } from './interactive.js';

function bootstrap() {
  initTheme();
  initInteractive();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap, { once: true });
} else {
  bootstrap();
}
