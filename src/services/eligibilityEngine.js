/**
 * Deterministic Rule-Based Eligibility Engine for YojanaAI (All-India).
 */

export const ELIGIBILITY_STATUS = {
  LIKELY_ELIGIBLE: 'likely_eligible',
  POTENTIALLY_ELIGIBLE: 'potentially_eligible',
  NEEDS_VERIFICATION: 'needs_verification',
  NOT_MATCHING: 'not_matching',
};

const STATUS_PRIORITY = {
  [ELIGIBILITY_STATUS.LIKELY_ELIGIBLE]: 1,
  [ELIGIBILITY_STATUS.POTENTIALLY_ELIGIBLE]: 2,
  [ELIGIBILITY_STATUS.NEEDS_VERIFICATION]: 3,
  [ELIGIBILITY_STATUS.NOT_MATCHING]: 4,
};

const INCOME_UPPER_BOUNDS = {
  below_2_5l: 250000,
  '2_5l_to_4_5l': 450000,
  '2_5l_to_6l': 600000,
  above_4_5l: 1000000,
  above_6l: 1000000,
};

const AGE_RANGES = {
  below_18: [0, 17],
  '18_40': [18, 40],
  '41_60': [41, 60],
  above_60: [61, 120],
};

export function evaluateScheme(scheme, answers = {}) {
  const rules = scheme.eligibilityRules || {};
  const userDocs = Array.isArray(answers.documents) ? answers.documents : [];
  const unknownDocs = userDocs.includes('unknown_docs');

  const conditionChecks = [];
  let hasUnmet = false;
  let hasUnknown = false;

  // 1. State check
  const userState = answers.state;
  const applicableStates = scheme.applicableStates || ['all_india'];
  if (!applicableStates.includes('all_india') && userState && userState !== 'all_india') {
    if (!applicableStates.includes(userState)) {
      hasUnmet = true;
      conditionChecks.push({
        status: 'unmet',
        text: {
          en: 'This state scheme is not applicable to your selected State/UT.',
          kn: 'ಈ ರಾಜ್ಯ ಯೋಜನೆಯು ನೀವು ಆಯ್ಕೆ ಮಾಡಿದ ರಾಜ್ಯಕ್ಕೆ ಅನ್ವಯಿಸುವುದಿಲ್ಲ.',
        },
      });
    } else {
      conditionChecks.push({
        status: 'met',
        text: {
          en: 'Applicable to your selected State/UT.',
          kn: 'ನೀವು ಆಯ್ಕೆ ಮಾಡಿದ ರಾಜ್ಯಕ್ಕೆ ಅನ್ವಯಿಸುತ್ತದೆ.',
        },
      });
    }
  }

  // 2. Beneficiary-specific checks
  const bCat = scheme.beneficiaryCategory;

  if (bCat === 'farmer') {
    if (answers.landOwnership) {
      if (rules.allowedLandOwnership && !rules.allowedLandOwnership.includes(answers.landOwnership)) {
        hasUnmet = true;
        conditionChecks.push({
          status: 'unmet',
          text: {
            en: 'Land ownership status does not match scheme criteria.',
            kn: 'ಭೂ ಮಾಲೀಕತ್ವದ ಸ್ಥಿತಿ ಯೋಜನೆಯ ನಿಯಮಗಳಿಗೆ ಹೊಂದಿಕೆಯಾಗುತ್ತಿಲ್ಲ.',
          },
        });
      } else {
        conditionChecks.push({
          status: 'met',
          text: {
            en: 'Land ownership/cultivation status matches.',
            kn: 'ಭೂ ಮಾಲೀಕತ್ವ/ಸಾಗುವಳಿ ಸ್ಥಿತಿ ಹೊಂದಿಕೆಯಾಗುತ್ತದೆ.',
          },
        });
      }
    } else {
      hasUnknown = true;
    }

    if (rules.allowedLandSizes) {
      if (!answers.landSize || answers.landSize === 'unknown') {
        hasUnknown = true;
      } else if (!rules.allowedLandSizes.includes(answers.landSize)) {
        hasUnmet = true;
        conditionChecks.push({
          status: 'unmet',
          text: {
            en: 'Landholding size is outside the scheme limit.',
            kn: 'ಭೂಮಿಯ ವಿಸ್ತೀರ್ಣ ಈ ಯೋಜನೆಯ ಮಿತಿಯಲ್ಲಿಲ್ಲ.',
          },
        });
      }
    }
  } else if (bCat === 'student') {
    if (rules.allowedEducationLevels) {
      if (!answers.educationLevel) {
        hasUnknown = true;
      } else if (!rules.allowedEducationLevels.includes(answers.educationLevel)) {
        hasUnmet = true;
        conditionChecks.push({
          status: 'unmet',
          text: {
            en: 'Current education level does not match this scholarship.',
            kn: 'ಪ್ರಸ್ತುತ ಶಿಕ್ಷಣದ ಮಟ್ಟ ಈ ವಿದ್ಯಾರ್ಥಿವೇತನಕ್ಕೆ ಹೊಂದಿಕೆಯಾಗುತ್ತಿಲ್ಲ.',
          },
        });
      } else {
        conditionChecks.push({
          status: 'met',
          text: {
            en: 'Education level matches scheme requirements.',
            kn: 'ಶಿಕ್ಷಣದ ಮಟ್ಟ ಯೋಜನೆಯ ನಿಯಮಗಳಿಗೆ ಹೊಂದಿಕೆಯಾಗುತ್ತದೆ.',
          },
        });
      }
    }

    if (rules.allowedCategories) {
      if (!answers.socialCategory || answers.socialCategory === 'skip') {
        hasUnknown = true;
      } else if (!rules.allowedCategories.includes(answers.socialCategory)) {
        hasUnmet = true;
        conditionChecks.push({
          status: 'unmet',
          text: {
            en: 'This scholarship is reserved for a specific social category.',
            kn: 'ಈ ವಿದ್ಯಾರ್ಥಿವೇತನವು ನಿರ್ದಿಷ್ಟ ಸಾಮಾಜಿಕ ವರ್ಗಕ್ಕೆ ಮೀಸಲಾಗಿದೆ.',
          },
        });
      }
    }
  } else if (bCat === 'citizen') {
    if (rules.minAge !== undefined || rules.maxAge !== undefined) {
      if (!answers.ageGroup || !AGE_RANGES[answers.ageGroup]) {
        hasUnknown = true;
      } else {
        const [uMin, uMax] = AGE_RANGES[answers.ageGroup];
        if (
          (rules.minAge !== undefined && uMax < rules.minAge) ||
          (rules.maxAge !== undefined && uMin > rules.maxAge)
        ) {
          hasUnmet = true;
          conditionChecks.push({
            status: 'unmet',
            text: {
              en: 'Age group is outside the eligible range.',
              kn: 'ವಯಸ್ಸಿನ ಗುಂಪು ಅರ್ಹ ಮಿತಿಯಲ್ಲಿಲ್ಲ.',
            },
          });
        }
      }
    }

    if (rules.allowedResidence) {
      if (!answers.residence) {
        hasUnknown = true;
      } else if (!rules.allowedResidence.includes(answers.residence)) {
        hasUnmet = true;
        conditionChecks.push({
          status: 'unmet',
          text: {
            en: 'Residence type (Rural/Urban) does not match.',
            kn: 'ವಾಸಸ್ಥಳದ ವಿಧ (ಗ್ರಾಮೀಣ/ನಗರ) ಹೊಂದಿಕೆಯಾಗುತ್ತಿಲ್ಲ.',
          },
        });
      }
    }

    if (rules.allowedGenders) {
      if (!answers.gender) {
        hasUnknown = true;
      } else if (!rules.allowedGenders.includes(answers.gender)) {
        hasUnmet = true;
        conditionChecks.push({
          status: 'unmet',
          text: {
            en: 'This scheme is specifically for female applicants.',
            kn: 'ಈ ಯೋಜನೆಯು ಮಹಿಳಾ ಅರ್ಜಿದಾರರಿಗೆ ಮಾತ್ರ.',
          },
        });
      }
    }
  }

  // 3. Income limit check
  if (rules.maxIncome !== undefined) {
    if (!answers.incomeRange || answers.incomeRange === 'unknown') {
      hasUnknown = true;
    } else {
      const upper = INCOME_UPPER_BOUNDS[answers.incomeRange] || 0;
      if (upper > rules.maxIncome) {
        hasUnmet = true;
        conditionChecks.push({
          status: 'unmet',
          text: {
            en: 'Family income exceeds the scheme limit.',
            kn: 'ಕುಟುಂಬದ ಆದಾಯ ಯೋಜನೆಯ ಮಿತಿಗಿಂತ ಹೆಚ್ಚಿದೆ.',
          },
        });
      }
    }
  }

  // 4. Required documents check
  const requiredDocIds = rules.requiredDocs || [];
  const missingDocs = unknownDocs
    ? requiredDocIds
    : requiredDocIds.filter((docId) => !userDocs.includes(docId));

  let status = ELIGIBILITY_STATUS.LIKELY_ELIGIBLE;
  if (hasUnmet) {
    status = ELIGIBILITY_STATUS.NOT_MATCHING;
  } else if (unknownDocs || hasUnknown) {
    status = ELIGIBILITY_STATUS.NEEDS_VERIFICATION;
  } else if (missingDocs.length > 0) {
    status = ELIGIBILITY_STATUS.POTENTIALLY_ELIGIBLE;
  }

  return {
    scheme,
    status,
    priority: STATUS_PRIORITY[status],
    missingDocs,
    conditionChecks,
    matchesCategoryFilter:
      !answers.assistanceType ||
      answers.assistanceType === 'all' ||
      scheme.category === answers.assistanceType,
  };
}

export function evaluateAllSchemes(schemes, answers = {}) {
  let pool = schemes;
  if (answers.beneficiaryType && answers.beneficiaryType !== 'all') {
    pool = schemes.filter((s) => s.beneficiaryCategory === answers.beneficiaryType);
  }
  const results = pool.map((scheme) => evaluateScheme(scheme, answers));
  return results.sort((a, b) => a.priority - b.priority);
}
