import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const DIST_DIR = path.join(ROOT_DIR, 'dist');
const SSR_DIR = path.join(ROOT_DIR, 'dist-ssr');
const INDEX_HTML_PATH = path.join(DIST_DIR, 'index.html');
const SSR_ENTRY_PATH = path.join(SSR_DIR, 'entry-server.js');
const PLACEHOLDER = '<!--app-html-->';

async function main() {
  try {
    if (!fs.existsSync(INDEX_HTML_PATH)) {
      throw new Error(`Template não encontrado em ${INDEX_HTML_PATH}`);
    }
    if (!fs.existsSync(SSR_ENTRY_PATH)) {
      throw new Error(`Bundle SSR não encontrado em ${SSR_ENTRY_PATH}`);
    }

    const template = fs.readFileSync(INDEX_HTML_PATH, 'utf8');
    if (!template.includes(PLACEHOLDER)) {
      throw new Error(`Placeholder "${PLACEHOLDER}" ausente em ${INDEX_HTML_PATH}`);
    }

    // pathToFileURL é obrigatório no Windows para import() dinâmico de caminhos absolutos ESM.
    const { render } = await import(pathToFileURL(SSR_ENTRY_PATH).href);
    if (typeof render !== 'function') {
      throw new Error('O módulo SSR não exporta uma função render().');
    }

    const { html } = render();
    if (typeof html !== 'string' || html.trim().length === 0) {
      throw new Error('render() retornou HTML vazio.');
    }

    // Função de callback evita interpretação especial de padrões "$&" ou "$$" no markup.
    const finalHtml = template.replace(PLACEHOLDER, () => html);
    fs.writeFileSync(INDEX_HTML_PATH, finalHtml, 'utf8');

    const bytes = Buffer.byteLength(finalHtml, 'utf8');
    console.log(
      `[prerender] HTML estático gerado com sucesso (${(bytes / 1024).toFixed(1)} KiB em dist/index.html).`,
    );
  } finally {
    fs.rmSync(SSR_DIR, { recursive: true, force: true });
  }
}

main().catch((err) => {
  console.error('[prerender] Falha na pré-renderização:', err);
  process.exit(1);
});
