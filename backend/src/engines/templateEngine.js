/**
 * Template Engine - Formats complaint letter from structured data
 * Pure function based - no side effects
 */

/**
 * Format date for complaint letter
 * @param {string} dateString - ISO date string
 * @returns {string} - Formatted date
 */
const formatDate = (dateString) => {
  if (!dateString) {
    return new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  const date = new Date(dateString);
  if (isNaN(date.getTime())) {
    return new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

/**
 * Format currency amount
 * @param {number} amount - The amount
 * @returns {string} - Formatted currency
 */
const formatCurrency = (amount) => {
  if (typeof amount !== 'number' || isNaN(amount)) {
    return '$0.00';
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(amount);
};

/**
 * Generate professional complaint letter
 * @param {Object} complaintData - Structured complaint data
 * @returns {string} - Formatted complaint letter
 */
const generateComplaintLetter = (complaintData) => {
  const {
    name = 'Customer',
    email = 'Not provided',
    company = 'Company',
    issue = 'No issue description provided',
    amount = 0,
    incidentDate = null
  } = complaintData;

  const formattedDate = formatDate(incidentDate);
  const formattedAmount = formatCurrency(amount);

  const letter = `
${'='.repeat(60)}
FORMAL CONSUMER COMPLAINT LETTER
${'='.repeat(60)}

Date: ${formattedDate}

TO:
Customer Complaints Department
${company}

FROM:
${name}
Email: ${email}

${'-'.repeat(60)}

RE: FORMAL COMPLAINT REGARDING SERVICES/PRODUCTS

${'-'.repeat(60)}

Dear Sir/Madam,

I am writing to formally lodge a complaint regarding the unsatisfactory 
experience I have encountered with your company. I request your immediate 
attention to resolve this matter.

COMPLAINT DETAILS:
------------------

Incident Date: ${formattedDate}
Description of Issue:
${issue}

${amount > 0 ? `Financial Impact: ${formattedAmount}` : ''}

REQUESTED RESOLUTION:
--------------------

I expect a prompt and satisfactory resolution to this matter. Please 
investigate this complaint and provide me with a written response within 
14 business days.

If this matter is not resolved satisfactorily, I reserve the right to:
- Escalate this complaint to consumer protection agencies
- Seek legal remedies available under consumer protection laws
- Share my experience to help other consumers

Please contact me at ${email} to discuss this matter further.

Thank you for your attention to this matter.

Yours sincerely,

${name}

${'='.repeat(60)}
CC: Consumer Protection Agency (if unresolved)
${'='.repeat(60)}
`.trim();

  return letter;
};

/**
 * Generate plain text version of complaint (without formatting)
 * @param {Object} complaintData - Structured complaint data
 * @returns {string} - Plain text complaint
 */
const generatePlainTextComplaint = (complaintData) => {
  const {
    name = 'Customer',
    email = 'Not provided',
    company = 'Company',
    issue = 'No issue description provided',
    amount = 0,
    incidentDate = null
  } = complaintData;

  const formattedDate = formatDate(incidentDate);
  const formattedAmount = formatCurrency(amount);

  let text = `FORMAL COMPLAINT\n\nDate: ${formattedDate}\n\nTo: Customer Complaints Department, ${company}\n\nFrom: ${name}\nEmail: ${email}\n\nIncident Date: ${formattedDate}\n\nDescription of Issue:\n${issue}\n`;

  if (amount > 0) {
    text += `\nFinancial Impact: ${formattedAmount}\n`;
  }

  text += `\nI expect a prompt and satisfactory resolution to this matter. Please investigate and respond within 14 business days.\n\nYours sincerely,\n${name}`;

  return text;
};

export { generateComplaintLetter, generatePlainTextComplaint };
