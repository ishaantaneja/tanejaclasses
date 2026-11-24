# Taneja Classes lead capture: one-time setup

The business is now **Taneja Classes** (formerly Math Wrath). Anything you already created under the old name (the Leads sheet, its Apps Script project, the GA4 account/property, the Clarity project, the Google Form) keeps working as it is; rename each one in its own app whenever you like. Nothing on the site depends on those names.

Everything on the site already works without this setup: the free test shows the score and the WhatsApp button works. These steps switch on (1) saving every lead to a Google Sheet, (2) Google Analytics 4 and (3) Microsoft Clarity. All three IDs go into one file: `assets/leads.js` (top three lines).

Sign in with the Google account that should own the leads (e.g. tanejaishaan3@gmail.com).

## 1. Google Sheet for leads (about 5 minutes)

1. Open https://sheets.new. A new blank sheet opens.
2. Click **Untitled spreadsheet** (top left) and rename it **Taneja Classes Leads**.
3. Menu **Extensions > Apps Script**. A new tab opens with a file called `Code.gs`.
4. Select everything in `Code.gs` and delete it. Paste the entire contents of `setup/google-apps-script.gs`.
5. Click the **Save** icon (or Ctrl/Cmd + S). Optional: rename the project (top left) to **Taneja Classes Leads**.
6. Click **Deploy** (top right) > **New deployment**.
7. Next to "Select type", click the gear icon > **Web app**.
8. Fill in:
   - Description: `Leads v1`
   - Execute as: **Me (your email)**
   - Who has access: **Anyone**
9. Click **Deploy**. Google asks for permission: click **Authorize access**, pick your account, then **Advanced > Go to Taneja Classes Leads (unsafe) > Allow**. (This warning appears for every personal script; the script only writes to this one sheet.)
10. Copy the **Web app URL**. It looks like `https://script.google.com/macros/s/AKfy..../exec`.
11. Test it: paste the URL into a browser tab. You should see "Taneja Classes leads endpoint is running." and a **Leads** tab with column headers appears in the sheet.
12. Send the URL to your bot. It goes into `assets/leads.js` as:
    `const LEADS_ENDPOINT = "https://script.google.com/macros/s/AKfy..../exec";`

Each lead becomes one row: received_at, timestamp, type (test/contact), name, grade, whatsapp, city, source ("How did you hear about us?"), score, weak_topics, message, page, landing_page, utm_source, utm_medium, utm_campaign, utm_term, utm_content, referrer.

If you ever edit the script: **Deploy > Manage deployments > pencil icon > Version: New version > Deploy**. The URL stays the same.

## 2. Google Analytics 4 (about 5 minutes)

1. Open https://analytics.google.com and sign in.
2. Click **Start measuring** (or **Admin > Create > Property** if you already have an account).
3. Account name: `Taneja Classes`. Click **Next**.
4. Property name: `Taneja Classes website`, Reporting time zone: **India**, Currency: **Indian Rupee (₹)**. Click **Next**, answer the business questions, click **Create** and accept the terms.
5. Choose platform: **Web**. Website URL: `ishaantaneja.github.io/tanejaclasses` (https). Stream name: `Taneja Classes site`. Click **Create stream**.
6. Copy the **Measurement ID** (looks like `G-AB12CD34EF`). Skip the "install manually" code; the site already has it.
7. Send the Measurement ID to your bot. It goes in as `const GA4_ID = "G-AB12CD34EF";`
8. Optional, after a day of data: **Admin > Events**, then mark `whatsapp_click`, `demo_click` and `form_submit` as **key events** (conversions).

Events the site sends: `whatsapp_click`, `demo_click`, `call_click`, `test_start`, `test_finish`, `form_submit`, `file_download`, plus `free_test_click` and `contact_open`.

## 3. Microsoft Clarity (about 3 minutes)

1. Open https://clarity.microsoft.com and sign in (a Google account works).
2. Click **+ New project**. Name: `Taneja Classes`, Website URL: `https://ishaantaneja.github.io/tanejaclasses/`, Category: **Education**. Click **Add new project**.
3. On the install screen, choose **Install manually** and look for the ID in the code: `clarity.ms/tag/abcd1234ef`. The part after `tag/` (e.g. `abcd1234ef`) is the project ID. It's also under **Settings > Overview > Project ID**.
4. Send the project ID to your bot. It goes in as `const CLARITY_ID = "abcd1234ef";`

## 4. Your existing "Reach out" Google Form

The site's Reach out button now opens a short form on the page itself, which includes "How did you hear about us?". Until the Sheet URL is set, pressing Send opens your existing Google Form (titled "Taneja Classes: Contact Us" unless you rename it) with the details already filled in, and the visitor taps Submit there. Once `LEADS_ENDPOINT` is set, Reach out enquiries go straight to the Leads sheet as `type = contact`.

Optional: also add the question to the Google Form itself so direct visitors to the form are asked too: open the form in https://docs.google.com/forms, click **+ (Add question)**, type `How did you hear about us?`, choose **Multiple choice**, and add: Google search, Google Maps, Instagram, YouTube, WhatsApp, Pamphlet/QR, Friend, Other.

## 5. Tracking campaigns with UTM links

Add UTM tags to links you share so each lead shows where it came from, for example:

- Instagram bio: `https://ishaantaneja.github.io/tanejaclasses/free-maths-diagnostic-test/?utm_source=instagram&utm_medium=bio&utm_campaign=free_test`
- Pamphlet QR code: `https://ishaantaneja.github.io/tanejaclasses/free-maths-diagnostic-test/?utm_source=pamphlet&utm_medium=qr&utm_campaign=dec2026`

The site keeps these values for the whole visit and saves them with the lead.

## Privacy note

The forms say the details are used only to share results and contact the family about Taneja Classes classes. The sheet is private to your Google account. Don't share it publicly.
