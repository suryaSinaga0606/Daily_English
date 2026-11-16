import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// Comprehensive observer to remove any Netlify-injected badge, iframe, or Shadow DOM host outside #root
function initNetlifyBadgeGuard() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  const isInsideAppRoot = (node) => {
    const rootEl = document.getElementById('root');
    return Boolean(rootEl && (node === rootEl || rootEl.contains(node)));
  };

  const isNetlifyInjectedNode = (node) => {
    if (!(node instanceof HTMLElement)) return false;
    if (isInsideAppRoot(node)) return false;
    if (['HTML', 'HEAD', 'BODY', 'SCRIPT', 'STYLE', 'LINK', 'META', 'NOSCRIPT'].includes(node.tagName)) {
      return false;
    }

    const src = (node.getAttribute('src') || '').toLowerCase();
    const idAndClass = `${node.id || ''} ${typeof node.className === 'string' ? node.className : ''}`.toLowerCase();
    const outerHtml = (node.outerHTML || '').toLowerCase();
    const shadowHtml = node.shadowRoot ? (node.shadowRoot.innerHTML || '').toLowerCase() : '';

    if (
      src.includes('netlify') ||
      idAndClass.includes('netlify') ||
      outerHtml.includes('netlify.com') ||
      outerHtml.includes('powered by netlify') ||
      shadowHtml.includes('netlify')
    ) {
      return true;
    }

    const computed = window.getComputedStyle(node);
    const zIndex = Number.parseInt(computed.zIndex, 10);
    const isFixedBottomRight =
      computed.position === 'fixed' &&
      !Number.isNaN(zIndex) &&
      zIndex >= 999999 &&
      computed.bottom !== 'auto' &&
      computed.right !== 'auto';

    return isFixedBottomRight;
  };

  const neutralizeAndRemove = (node) => {
    if (!(node instanceof HTMLElement) || isInsideAppRoot(node)) return;
    node.style.setProperty('display', 'none', 'important');
    node.style.setProperty('visibility', 'hidden', 'important');
    node.remove();
  };

  const purgeInjectedNodes = () => {
    const rootScope = document.documentElement;
    if (!rootScope) return;
    for (const el of Array.from(rootScope.querySelectorAll('*'))) {
      if (isNetlifyInjectedNode(el)) {
        neutralizeAndRemove(el);
      }
    }
    // Also check direct children of <html> outside <head> and <body>
    for (const child of Array.from(rootScope.children)) {
      if (isNetlifyInjectedNode(child)) {
        neutralizeAndRemove(child);
      }
    }
  };

  purgeInjectedNodes();

  const observer = new MutationObserver((mutations) => {
    for (const m of mutations) {
      for (const added of m.addedNodes) {
        if (isNetlifyInjectedNode(added)) {
          neutralizeAndRemove(added);
        } else if (added instanceof HTMLElement && !isInsideAppRoot(added)) {
          for (const desc of Array.from(added.querySelectorAll?.('*') || [])) {
            if (isNetlifyInjectedNode(desc)) {
              neutralizeAndRemove(desc);
            }
          }
        }
      }
    }
  });

  observer.observe(document.documentElement, { childList: true, subtree: true });

  // Poll every 300ms for the first 5 seconds to catch async late-loaded Netlify scripts
  let elapsed = 0;
  const intervalId = window.setInterval(() => {
    purgeInjectedNodes();
    elapsed += 300;
    if (elapsed >= 5000) {
      window.clearInterval(intervalId);
    }
  }, 300);

  window.addEventListener('load', purgeInjectedNodes, { once: true });
}

initNetlifyBadgeGuard();

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
