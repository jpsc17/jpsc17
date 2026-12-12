import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { App } from './App';

/**
 * Renderiza a aplicação em HTML estático para pré-renderização (SSG) no build.
 */
export function render(): { html: string } {
  const html = renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  );

  return { html };
}
