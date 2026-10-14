# Enquiry form setup

The form on the site **works with no setup**: on submit it opens WhatsApp with the
visitor's message already typed out to +234 813 943 8889 — they just press Send.

The two extras below are optional. Each turns on as soon as its env vars exist in
Vercel (Project → Settings → Environment Variables), then redeploy.

## 1. Save every enquiry to a Google Sheet (≈5 min)

Useful because it keeps a record even if someone fills the form but never presses
Send in WhatsApp.

1. Create a new Google Sheet. In row 1 add the headers:
   `Received | Name | Email | Phone | Service | Date | Details | Persona`
2. **Extensions → Apps Script**, replace everything with:

   ```js
   function doPost(e) {
     const d = JSON.parse(e.postData.contents);
     SpreadsheetApp.getActiveSpreadsheet().getSheets()[0].appendRow([
       d.receivedAt, d.name, d.email, d.phone || "", d.service,
       d.date || "", d.details, d.persona || "",
     ]);
     return ContentService.createTextOutput("ok");
   }
   ```
3. **Deploy → New deployment → Web app**. Execute as: *Me*. Who has access: *Anyone*.
   Authorize when asked, then copy the **Web app URL**.
4. In Vercel add `SHEETS_WEBHOOK_URL` = that URL.

Tip: in the Google Sheets phone app you can turn on notifications for edits to get a
push whenever a row is added.

## 2. Automatic WhatsApp ping via CallMeBot (≈2 min, free)

This messages *you* the enquiry straight away, even if the visitor never presses Send.

1. Save **+34 644 51 95 23** in your phone contacts (check
   [callmebot.com](https://www.callmebot.com/blog/free-api-whatsapp-messages/) in case
   the number has changed).
2. From your WhatsApp, send it: `I allow callmebot to send me messages`
3. You'll get a reply with your API key.
4. In Vercel add:
   - `CALLMEBOT_PHONE` = `+2348139438889`
   - `CALLMEBOT_APIKEY` = the key you got

CallMeBot is a free personal service. It's fine for a portfolio, but it is not an
official WhatsApp Business API, so don't rely on it for anything critical.

## Local testing

Copy `.env.example` to `.env.local`, fill in what you want, then run `pnpm dev`.
