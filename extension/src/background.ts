const API_URL = "http://localhost:3000/api/translate";

console.log("%c[BG][INIT] 🚀 Service worker started");

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === "translate") {
    console.log(
      `%c[BG][RECEIVE] 📥 Message from content script:`, message.text,
    );

    // ===== API Request =====
    console.log(`%c[BG][API] 🚀 POST → ${API_URL}`, {
      text: message.text,
    });

    fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: message.text }),
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP Error: ${res.status}`);
        return res.json();
      })
      .then((data) => {
        console.log(`[BG][API] ✅ Success`, data);

        console.log(
          `%c[BG][RESPOND] 📤 Sending response back:`,

          data.modern,
        );

        sendResponse(data);
      })
      .catch((err) => {
        // CRITICAL: We MUST send a response even on error to close the channel
        sendResponse({
          original: message.text,
          modern: message.text,
          error: err.message,
        });
      });

    // Tells Chrome we will call sendResponse asynchronously
    return true;
  }
});
