import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// Lightweight observer to remove any Netlify-injected badge or Shadow DOM host outside #root
function initNetlifyBadgeGuard() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  const rootEl = document.getElementById('root');

  const isNetlifyInjectedNode = (node) => {
    if (!(node instanceof HTMLElement)) return false;
    if (node === rootEl || (rootEl && rootEl.contains(node))) return false;
    if (['SCRIPT', 'STYLE', 'LINK', 'META', 'NOSCRIPT'].includes(node.tagName)) return false;

    const idAndClass = `${node.id || ''} ${node.className || ''}`.toLowerCase();
    const hasNetlifyLink = Boolean(node.querySelector?.('a[href*="netlify.com"]')) ||
      (node.tagName === 'A' && (node.getAttribute('href') || '').includes('netlify.com'));
    const hasNetlifyShadow = Boolean(
      node.shadowRoot &&
        (node.shadowRoot.innerHTML.toLowerCase().includes('netlify') ||
          Boolean(node.shadowRoot.querySelector('a[href*="netlify.com"]')))
    );
    const isFixedOutsideRoot =
      window.getComputedStyle(node).position === 'fixed' &&
      (idAndClass.includes('netlify') ||
        (node.textContent || '').toLowerCase().includes('powered by netlify'));

    return hasNetlifyLink || hasNetlifyShadow || isFixedOutsideRoot || idAndClass.includes('netlify-badge');
  };

  const purgeInjectedNodes = () => {
    if (!document.body) return;
    for (const child of Array.from(document.body.children)) {
      if (isNetlifyInjectedNode(child)) {
        child.remove();
      }
    }
  };

  purgeInjectedNodes();

  const observer = new MutationObserver((mutations) => {
    for (const m of mutations) {
      for (const added of m.addedNodes) {
        if (isNetlifyInjectedNode(added)) {
          added.remove();
        }
      }
    }
  });

  if (document.body) {
    observer.observe(document.body, { childList: true });
  }
  window.addEventListener('load', purgeInjectedNodes, { once: true });
}

initNetlifyBadgeGuard();

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
