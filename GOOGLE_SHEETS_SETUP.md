# Connect Your Free Google Sheets Live Inventory ($0 Forever)

Your Parts Shop works immediately in **Local Preview Mode** (saving edits in your current browser). To make every item you add, edit, or delete in **Owner Mode** sync live to **all customers** visiting your GitHub Pages website—for **$0 with no credit card**—follow these 4 quick steps:

1. **Create a Google Sheet:** Open [sheets.new](https://sheets.new) in your Google account and name it `Lilian CRDI Parts Inventory`.
2. **Paste the Apps Script:**
   - In Google Sheets, click **Extensions → Apps Script**.
   - Delete the starter code and paste the entire contents of [`google-apps-script/Code.gs`](google-apps-script/Code.gs).
   - *(Optional)* Change `OWNER_PIN = '1271'` to any PIN you prefer (and match it in `src/data/siteData.ts`).
   - Click **Save** (floppy disk icon).
3. **Deploy as a Free Web App:**
   - Click **Deploy → New deployment**.
   - Click the gear icon next to *Select type* and choose **Web app**.
   - Set **Execute as:** `Me`
   - Set **Who has access:** `Anyone`
   - Click **Deploy**, authorize your Google account, and copy the **Web app URL** (`https://script.google.com/macros/s/.../exec`).
4. **Paste the URL into your site:**
   - Open `src/data/siteData.ts`, find `SHOP_SYNC_CONFIG.appsScriptUrl`, and paste your Web App URL.
   - Commit and push to GitHub Pages (or ask me to push it for you!).

Once connected, any photo you upload in Owner Mode is saved automatically into a `Lilian-CRDI-Parts-Photos` folder in your free Google Drive, and every visitor immediately sees your latest inventory!
