// ---------------------------
// Trigger: runs automatically on form submit
function onFormSubmitSimple(e) {
  if (!e || !e.range) return;

  const sheet = e.range.getSheet();
  const sheetName = sheet.getName();

  if (sheetName === "Individual Delegate Responses") {
    handleIndividualDelegate(sheet, e.range.getRow());
  } else if (sheetName === "Delegation Responses") {
    handleDelegation(sheet, e.range.getRow());
  }
}

// ---------------------------
// CONFIGURATION (Replace with real values in deployment)
const CONFIG = {
  BANK_ACCOUNT_NO: "YOUR_ACCOUNT_NUMBER",
  IBAN: "YOUR_IBAN",
  ACCOUNT_TITLE: "YOUR_ACCOUNT_TITLE",
  BANK_NAME: "YOUR_BANK_NAME",
  WHATSAPP_CONTACT: "YOUR_WHATSAPP_NUMBER",
  CONTACT_EMAIL: "your@email.com"
};

// ---------------------------
// Individual Delegate
function handleIndividualDelegate(sheet, row) {
  const data = sheet.getRange(row, 1, 1, sheet.getLastColumn()).getValues()[0];

  const email = data[1];
  const name = data[2];
  const paymentDetailsSent = data[17];
  const paymentVerified = data[18];
  const registrationConfirmed = data[19];

  if (email && (!paymentDetailsSent || paymentDetailsSent === "")) {
    const subject = "MUN Registration - Payment Instructions";
    const body = `Hello ${name},

Thank you for registering. Your registration will be confirmed after payment is received.

Payment: Rs. 3000 via Bank Transfer / Easypaisa / JazzCash.

Account details:
ACCOUNT NO: ${CONFIG.BANK_ACCOUNT_NO}
IBAN: ${CONFIG.IBAN}
ACCOUNT TITLE: ${CONFIG.ACCOUNT_TITLE}
BANK NAME: ${CONFIG.BANK_NAME}

Send payment proof with:
– Transaction screenshot
– Transaction ID
– Full name
– Account title
– Account number

Contact us on WhatsApp: ${CONFIG.WHATSAPP_CONTACT}
Email: ${CONFIG.CONTACT_EMAIL}

Regards,
Registration Team`;

    MailApp.sendEmail(email, subject, body);
    sheet.getRange(row, 18).setValue("Yes");
  }

  if (email && paymentVerified === "Yes" && (!registrationConfirmed || registrationConfirmed === "")) {
    sendConfirmationEmail(sheet, row, name, email, 20);
  }
}

// ---------------------------
// Delegation (Head Delegate)
function handleDelegation(sheet, row) {
  const data = sheet.getRange(row, 1, 1, sheet.getLastColumn()).getValues()[0];

  const name = data[3];
  const email = data[7];
  const paymentDetailsSent = data[sheet.getLastColumn() - 3];
  const paymentVerified = data[sheet.getLastColumn() - 2];
  const registrationConfirmed = data[sheet.getLastColumn() - 1];

  if (email && (!paymentDetailsSent || paymentDetailsSent === "")) {
    const subject = `MUN Registration - Payment Instructions for ${name}`;
    const body = `Hello ${name},

Your delegation registration will be confirmed after payment is received.

Payment:
Rs. 3000 per delegate via Bank Transfer / Easypaisa / JazzCash.

Account details:
ACCOUNT NO: ${CONFIG.BANK_ACCOUNT_NO}
IBAN: ${CONFIG.IBAN}
ACCOUNT TITLE: ${CONFIG.ACCOUNT_TITLE}
BANK NAME: ${CONFIG.BANK_NAME}

Send payment proof including:
– Transaction screenshot
– Transaction ID
– Head delegate name

Contact WhatsApp: ${CONFIG.WHATSAPP_CONTACT}
Email: ${CONFIG.CONTACT_EMAIL}

Regards,
Registration Team`;

    MailApp.sendEmail(email, subject, body);
    sheet.getRange(row, sheet.getLastColumn() - 2).setValue("Yes");
  }

  if (email && paymentVerified === "Yes" && (!registrationConfirmed || registrationConfirmed === "")) {
    sendConfirmationEmail(sheet, row, name, email, sheet.getLastColumn());
  }
}

// ---------------------------
// Confirmation Email
function sendConfirmationEmail(sheet, row, name, email, registrationConfirmedCol) {
  if (!email) return;

  const subject = "MUN Registration Confirmed";
  const body = `Hello ${name},

Your payment has been successfully verified and your MUN registration is officially confirmed.

Committee and country allocations will be shared soon.

For queries, contact us on WhatsApp: ${CONFIG.WHATSAPP_CONTACT}

Regards,
Registration Team`;

  MailApp.sendEmail(email, subject, body);
  sheet.getRange(row, registrationConfirmedCol).setValue("Yes");
}