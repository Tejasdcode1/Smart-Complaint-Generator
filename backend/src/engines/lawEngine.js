/**
 * Law Engine - Rule-based keyword detection for consumer protection laws
 * Pure function based - no side effects
 */

const LAW_RULES = [
  {
    keywords: ['refund', 'money back', 'return', 'cancel', 'defective', 'broken'],
    laws: ['Consumer Protection Act - Right to Refund', 'Sale of Goods Act'],
    nextSteps: [
      'Request a written refund policy from the company',
      'Document all communication with the seller',
      'Provide evidence of the defect or issue',
      'Set a deadline for resolution (typically 14-30 days)'
    ]
  },
  {
    keywords: ['delivery', 'late delivery', 'missing package', 'shipping', 'lost package'],
    laws: ['Consumer Protection Act - Delivery Standards', 'Sale of Goods Act - Delivery Terms'],
    nextSteps: [
      'Check tracking information and delivery confirmation',
      'Contact the courier company for status updates',
      'Request compensation for late delivery',
      'File a complaint if package is lost'
    ]
  },
  {
    keywords: ['warranty', 'guarantee', 'repair', 'replacement', 'manufacturing defect'],
    laws: ['Consumer Guarantees Act', 'Warranty Act'],
    nextSteps: [
      'Check warranty terms and validity period',
      'Document the defect with photos/videos',
      'Contact manufacturer for warranty claim',
      'Request repair or replacement under warranty'
    ]
  },
  {
    keywords: ['unfair', 'deceptive', 'false advertisement', 'misleading', 'scam', 'fraud'],
    laws: ['Consumer Protection Act - Unfair Practices', 'Fair Trading Act'],
    nextSteps: [
      'Gather evidence of deceptive practices',
      'Report to consumer protection agency',
      'Document all misleading statements',
      'Consider filing a formal complaint'
    ]
  },
  {
    keywords: ['overcharge', 'billing', 'hidden fees', 'unauthorized charge', 'price increase'],
    laws: ['Consumer Protection Act - Pricing Transparency', 'Fair Billing Act'],
    nextSteps: [
      'Request itemized billing statement',
      'Challenge unauthorized charges in writing',
      'Request refund of hidden fees',
      'Report to billing oversight agency'
    ]
  },
  {
    keywords: ['privacy', 'data breach', 'personal information', 'spam', 'unsolicited'],
    laws: ['Data Protection Act', 'Privacy Act'],
    nextSteps: [
      'Request explanation of data usage',
      'Demand deletion of personal data',
      'Report data breach to privacy commission',
      'Change passwords and secure accounts'
    ]
  },
  {
    keywords: ['airline', 'flight', 'delayed', 'cancelled flight', 'boarding', 'luggage'],
    laws: ['Air Passenger Rights Act', 'Consumer Protection Act - Transport'],
    nextSteps: [
      'Request compensation for delays over 2 hours',
      'Document flight disruption details',
      'Claim reimbursement for expenses',
      'File complaint with aviation authority'
    ]
  },
  {
    keywords: ['bank', 'loan', 'interest', 'fee', 'mortgage', 'credit card'],
    laws: ['Banking Code of Practice', 'Financial Services Act'],
    nextSteps: [
      'Request breakdown of charges',
      'Escalate to customer complaints department',
      'Seek financial ombudsman assistance',
      'Review contract terms carefully'
    ]
  },
  {
    keywords: ['insurance', 'claim', 'denied', 'premium', 'coverage'],
    laws: ['Insurance Contracts Act', 'Consumer Protection Act'],
    nextSteps: [
      'Request written reason for denial',
      'Review policy terms and conditions',
      'Appeal the decision internally',
      'Seek legal advice for complex cases'
    ]
  },
  {
    keywords: ['landlord', 'rent', 'security deposit', 'eviction', 'repairs', 'maintenance'],
    laws: ['Residential Tenancies Act', 'Tenancy Law'],
    nextSteps: [
      'Document all property issues with photos',
      'Request repairs in writing',
      'Withhold rent if repairs not done (legal restrictions apply)',
      'Contact tenancy tribunal for disputes'
    ]
  }
];

/**
 * Detect relevant laws based on issue keywords
 * @param {string} issueText - The user's complaint description
 * @returns {Object} - { suggestedLaws: string[], nextSteps: string[] }
 */
const detectLaws = (issueText) => {
  if (!issueText || typeof issueText !== 'string') {
    return {
      suggestedLaws: [],
      nextSteps: []
    };
  }

  const lowerIssue = issueText.toLowerCase();
  const matchedRules = [];
  const allNextSteps = new Set();

  for (const rule of LAW_RULES) {
    const hasKeyword = rule.keywords.some(keyword => lowerIssue.includes(keyword));
    if (hasKeyword) {
      matchedRules.push(...rule.laws);
      rule.nextSteps.forEach(step => allNextSteps.add(step));
    }
  }

  const uniqueLaws = [...new Set(matchedRules)];
  const uniqueNextSteps = [...allNextSteps];

  if (uniqueLaws.length === 0) {
    return {
      suggestedLaws: ['General Consumer Protection Law'],
      nextSteps: [
        'Document all relevant evidence and communications',
        'Contact the company directly to resolve the issue',
        'Escalate to consumer protection agency if unresolved',
        'Consider seeking legal advice for complex matters'
      ]
    };
  }

  return {
    suggestedLaws: uniqueLaws,
    nextSteps: uniqueNextSteps.slice(0, 5)
  };
};

export { detectLaws };
