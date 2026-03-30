const toggle = document.getElementById('toggle');
const badge = document.getElementById('badge');
const mainBody = document.getElementById('main-body');
const notWA = document.getElementById('not-wa');

chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
  const tab = tabs[0];
  const isWhatsApp = tab && tab.url && tab.url.startsWith('https://web.whatsapp.com');

  if (!isWhatsApp) {
    notWA.style.display = 'block';
    return;
  }

  mainBody.style.display = 'block';

  // Load saved state
  chrome.storage.local.get(['rightClickEnabled'], (result) => {
    const enabled = result.rightClickEnabled !== false;
    toggle.checked = enabled;
    updateBadge(enabled);
  });

  toggle.addEventListener('change', () => {
    const enabled = toggle.checked;
    chrome.storage.local.set({ rightClickEnabled: enabled });
    updateBadge(enabled);

    // Tell content script to apply new state
    chrome.tabs.sendMessage(tab.id, { type: 'SET_STATE', enabled });
  });
});

function updateBadge(enabled) {
  badge.textContent = enabled ? 'Enabled' : 'Disabled';
  badge.className = 'badge ' + (enabled ? 'on' : 'off');
}
