# Google Workspace Form Automation

This is an automated Google Apps Script that triggers every time a user submits a Google Form. It captures their data, logs it into a Google Sheet, and fires off a personalized email notification instantly.

## Live Demo
You can test the live form automation here:
[Form Link](https://forms.gle/KihPhEkv794ztsmz6)

## How it Works
1. A user fills out the linked Google Form with their name and email.
2. Google Sheets catches the response.
3. This Apps Script triggers `onFormSubmit`, processes the latest row, and uses `GmailApp` to send a welcome email.
