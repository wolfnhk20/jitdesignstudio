export function renderErrorPage(): string {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Something went wrong | JIT Design Studio</title>
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..600;1,6..96,400..600&family=Montserrat:wght@300;400;500&display=swap" />
    <style>
      :root { --midnight: #0c141e; --ivory: #f6f4ef; --gold: #e9c176; --royal: #2d374c; }
      * { box-sizing: border-box; }
      body {
        margin: 0;
        min-height: 100vh;
        display: grid;
        place-items: center;
        padding: 1.5rem;
        background: var(--midnight);
        color: var(--ivory);
        font-family: "Montserrat", system-ui, sans-serif;
        font-weight: 300;
      }
      .card { max-width: 32rem; width: 100%; text-align: center; padding: 2.5rem 2rem; border: 1px solid rgba(233, 193, 118, 0.25); }
      .eyebrow { margin: 0; font-size: 0.68rem; font-weight: 500; letter-spacing: 0.32em; text-transform: uppercase; color: var(--gold); }
      h1 { margin: 1rem 0 0; font-family: "Bodoni Moda", Georgia, serif; font-size: 2.25rem; font-weight: 400; line-height: 1.1; color: var(--ivory); }
      .rule { width: 3.5rem; height: 1px; margin: 1.5rem auto; background: linear-gradient(90deg, transparent, var(--gold), transparent); }
      p { margin: 0 0 2rem; font-size: 0.95rem; line-height: 1.65; color: rgba(246, 244, 239, 0.72); }
      .actions { display: flex; gap: 0.75rem; justify-content: center; flex-wrap: wrap; }
      a, button {
        padding: 0.85rem 1.75rem;
        font-family: inherit;
        font-size: 0.7rem;
        font-weight: 500;
        letter-spacing: 0.28em;
        text-transform: uppercase;
        text-decoration: none;
        cursor: pointer;
        border: 1px solid transparent;
        transition: opacity 0.2s ease;
      }
      .primary { background: var(--gold); color: var(--midnight); }
      .secondary { background: transparent; color: var(--ivory); border-color: rgba(233, 193, 118, 0.45); }
      a:hover, button:hover { opacity: 0.85; }
    </style>
  </head>
  <body>
    <div class="card">
      <p class="eyebrow">JIT Design Studio · Pune</p>
      <h1>This page didn't load</h1>
      <div class="rule"></div>
      <p>Something went wrong on our end. You can try refreshing the page or head back home.</p>
      <div class="actions">
        <button class="primary" onclick="location.reload()">Try again</button>
        <a class="secondary" href="/">Go home</a>
      </div>
    </div>
  </body>
</html>`;
}
