# Google Sheets enquiry storage setup

This folder contains the Google Apps Script backend for the portfolio contact form.

## What it does

- Creates a private Google spreadsheet named **Harshal Deore - Website Enquiries**.
- Creates an **Enquiries** tab with timestamp, contact details, project type, budget, timeline and message columns.
- Accepts contact-form submissions and appends them as rows.
- Includes required-field validation, basic input limits, a honeypot field and a script lock to prevent simultaneous writes from colliding.

## One-time setup in your Google account

1. Sign in to the Google account where you want to own the enquiries.
2. Open [Google Apps Script](https://script.google.com/).
3. Create a new standalone project named **Portfolio Enquiry Collector**.
4. Replace the starter code in `Code.gs` with the contents of this folder's `Code.gs`.
5. Select the `setup` function and click **Run**. Review and grant Google's requested spreadsheet permissions.
6. Open **Execution log** and copy the spreadsheet URL printed by `setup`. The spreadsheet is created in your Google Drive and remains private unless you share it.
7. Click **Deploy → New deployment → Web app**.
8. Set **Execute as** to **Me** and **Who has access** to **Anyone**, then deploy. Authorize if prompted.
9. Copy the deployed Web app URL ending in `/exec`.

## Connect the website

The deployed URL is unique to your Google account, so it cannot be prefilled by us. Once you provide that URL, it can be added to `contact.html` and the current mailto behaviour can be replaced with form submission.

Do not publish the spreadsheet itself or put its ID in the public website. Only the Apps Script Web app URL belongs in the website code.

## Important

- The Web app must be deployed with access set to **Anyone** so visitors who are not signed into Google can submit the form.
- If you change the script after deployment, create a new deployment version or edit the existing deployment to use the new version.
- This is a lightweight lead-capture solution, not a full CRM. Apps Script quotas and Google's service terms apply.
