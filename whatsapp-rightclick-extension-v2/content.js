// WhatsApp Right-Click Fixer v2 - content script
// Runs at document_start before WhatsApp or any bookmarklet registers listeners

(function () {
  let enabled = true;

  // This handler runs FIRST (capture phase, registered at document_start)
  // stopImmediatePropagation kills ALL other listeners — including WhatsApp's own,
  // bookmarklets, or any anonymous handlers already registered.
  function allowContextMenu(e) {
    if (enabled) {
      e.stopImmediatePropagation();
      // Do NOT call preventDefault — we want the native menu to appear
    }
  }

  // Register immediately at the earliest possible moment
  window.addEventListener('contextmenu', allowContextMenu, true);

  // Load saved state
  chrome.storage.local.get(['rightClickEnabled'], (result) => {
    enabled = result.rightClickEnabled !== false; // default: enabled
  });

  // Listen for toggle messages from popup
  chrome.runtime.onMessage.addListener((msg) => {
    if (msg.type === 'SET_STATE') {
      enabled = msg.enabled;
    }
  });
})();
