// Background service worker for Tab Graveyard

chrome.commands.onCommand.addListener(async (command) => {
  if (command === 'bury-tab') {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (tab) {
      // Store pending bury request, popup will pick it up
      await chrome.storage.local.set({ pendingBury: { url: tab.url, title: tab.title, tabId: tab.id } });
      await chrome.action.openPopup();
    }
  }
});
