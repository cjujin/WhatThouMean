let debounceTimer: number | null = null;

const observer = new MutationObserver(() => {
  
  const subContainer = document.querySelector('.player-timedtext-text-container') as HTMLElement;
  if (!subContainer) return;

  const rawText = subContainer.innerText.trim();
  
  
  if (!rawText || subContainer.dataset.lastSeen === rawText) return;

  
  if (debounceTimer) {
    window.clearTimeout(debounceTimer);
  }

  debounceTimer = window.setTimeout(() => {
    console.log("SCOUT: Text stabilized. Sending to Radio:", rawText);
    
    subContainer.dataset.lastSeen = rawText;

    chrome.runtime.sendMessage({ action: 'translate', text: rawText }, (response) => {
      if (chrome.runtime.lastError) {
        console.error("SCOUT: Communication error:", chrome.runtime.lastError.message);
        return;
      }

      if (response?.modern && response.modern !== rawText) {
        console.log("SCOUT: Updating UI with modern text:", response.modern);
        
        const span = subContainer.querySelector('span');
        if (span) {
          span.innerText = response.modern;
        } else {
          subContainer.innerText = response.modern;
        }
      }
    });
  }, 500);
});

observer.observe(document.body, { 
  childList: true, 
  subtree: true 
});