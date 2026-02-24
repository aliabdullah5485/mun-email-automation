# MUN Email Automation

## Overview

This project was developed to automate email communication for MUN registration management and significantly reduce manual workload.

Previously, two emails were sent manually to each delegate:

* Payment instruction email
* Registration confirmation email after payment verification

This automation system handles both processes automatically based on form submission and spreadsheet updates.

The system was successfully used to manage registrations for approximately **400 delegates**, improving efficiency and eliminating manual email handling.

## Features

* Automatic payment instruction email on form submission
* Automated registration confirmation email after payment verification
* Supports individual delegate registrations
* Supports delegation registrations
* Tracks email sending status in spreadsheet columns
* WhatsApp and email contact information integration
* Bank payment instruction templating

## Technology Stack

* Google Apps Script
* Google Sheets Trigger System
* Gmail Automation via MailApp

## How It Works

1. User submits MUN registration form
2. Spreadsheet receives response
3. `onFormSubmitSimple()` trigger runs automatically
4. System checks:

   * Sheet type
   * Email status
   * Payment verification status
5. Appropriate email is sent and status is updated

## Configuration

Before deployment, update the configuration object inside the script:

```javascript
const CONFIG = {
  BANK_ACCOUNT_NO: "YOUR_ACCOUNT_NUMBER",
  IBAN: "YOUR_IBAN",
  ACCOUNT_TITLE: "YOUR_ACCOUNT_TITLE",
  BANK_NAME: "YOUR_BANK_NAME",
  WHATSAPP_CONTACT: "YOUR_WHATSAPP_NUMBER",
  CONTACT_EMAIL: "your@email.com"
};
```

Replace placeholder values with real deployment data.

## Deployment

1. Open Google Apps Script editor
2. Paste the script code
3. Set up form submit triggers for:

   * Individual Delegate Responses sheet
   * Delegation Responses sheet

## Impact

* Reduced manual email processing
* Enabled scalable registration handling
* Improved response time for delegates
* Ensured consistent communication

## Author

Ali Abdullah

## License

This project is open for educational and organizational use.
