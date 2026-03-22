let debounceTimer: ReturnType<typeof setTimeout> | null = null;

// ===== Observer =====
const observer = new MutationObserver(() => {
  const subContainer = document.querySelector(
    ".player-timedtext-text-container",
  ) as HTMLElement;
  if (!subContainer) return;

  const rawText = subContainer.innerText.trim();

  if (!rawText || subContainer.dataset.lastTranslated === rawText) return;

  // ===== Debounce Handling =====
  if (debounceTimer) clearTimeout(debounceTimer);

  debounceTimer = setTimeout(() => {
    subContainer.dataset.lastTranslated = rawText;

    // ===== Send Message =====
    chrome.runtime.sendMessage(
      { action: "translate", text: rawText },
      (response) => {
        if (chrome.runtime.lastError) {
          console.error(
            `%c[EXTENSION: Error] 🛑 Message failed: ${chrome.runtime.lastError.message}`,
            "color: #e74c3c;",
          );
          return;
        }

        if (response && response.modern && response.modern !== rawText) {
          console.log(
            `%c[CS] ✅ Received Translation: "${response.modern}"`,
            "color: #2ecc71; font-weight: bold;",
          );

          const span = subContainer.querySelector("span");
          if (span) {
            span.innerText = response.modern;
          } else {
            subContainer.innerText = response.modern;
          }
        }
      },
    );
  }, 500);
});

observer.observe(document.body, { childList: true, subtree: true });
