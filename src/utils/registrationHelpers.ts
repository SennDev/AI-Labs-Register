import {
  TRANSLATIONS,
  resolveInitialLanguage,
  type Language,
} from './i18n';
import type {
  ChallengeCategory,
  ParticipationModality,
  RegistrationFormInput,
} from './validation';

export { resolveInitialLanguage };
export const DRAFT_STORAGE_KEY = 'ia_labs_draft_v1';

export const EMPTY_REGISTRATION_INPUT: RegistrationFormInput = {
  fullName: '',
  email: '',
  departmentSelect: '',
  departmentDetail: '',
  challengeTitle: '',
  problemDescription: '',
  category: '',
  modality: 'Individual',
  teammates: '',
  commitmentAccepted: false,
};

export interface ReceiptData {
  folio: string;
  fullName: string;
  email: string;
  department: string;
  challengeTitle: string;
  category: ChallengeCategory;
  modality: ParticipationModality;
  teammates: string;
  submittedAt: Date;
}

/**
 * Returns true if any user-entered field holds non-default content worth restoring.
 */
export function hasMeaningfulDraft(input: RegistrationFormInput): boolean {
  return (
    input.fullName.trim().length > 0 ||
    input.email.trim().length > 0 ||
    input.departmentSelect.trim().length > 0 ||
    input.departmentDetail.trim().length > 0 ||
    input.challengeTitle.trim().length > 0 ||
    input.problemDescription.trim().length > 0 ||
    input.category.trim().length > 0 ||
    input.modality === 'En equipo' ||
    input.teammates.trim().length > 0 ||
    input.commitmentAccepted === true
  );
}

/**
 * Safely parse a serialized form draft from localStorage.
 */
export function parseDraftJson(raw: string | null): RegistrationFormInput | null {
  if (!raw) {
    return null;
  }
  try {
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    if (!parsed || typeof parsed !== 'object') {
      return null;
    }
    const modality: ParticipationModality =
      parsed.modality === 'En equipo' ? 'En equipo' : 'Individual';

    const restored: RegistrationFormInput = {
      fullName: typeof parsed.fullName === 'string' ? parsed.fullName : '',
      email: typeof parsed.email === 'string' ? parsed.email : '',
      departmentSelect:
        typeof parsed.departmentSelect === 'string'
          ? parsed.departmentSelect
          : '',
      departmentDetail:
        typeof parsed.departmentDetail === 'string'
          ? parsed.departmentDetail
          : '',
      challengeTitle:
        typeof parsed.challengeTitle === 'string' ? parsed.challengeTitle : '',
      problemDescription:
        typeof parsed.problemDescription === 'string'
          ? parsed.problemDescription
          : '',
      category: typeof parsed.category === 'string' ? parsed.category : '',
      modality,
      teammates: typeof parsed.teammates === 'string' ? parsed.teammates : '',
      commitmentAccepted: Boolean(parsed.commitmentAccepted),
    };

    return hasMeaningfulDraft(restored) ? restored : null;
  } catch {
    return null;
  }
}

/**
 * Format a clean localized plain-text confirmation receipt for clipboard copy or .txt download.
 */
export function formatReceiptText(receipt: ReceiptData, lang: Language): string {
  const tReceipt = TRANSLATIONS[lang].receipt;
  const tForm = TRANSLATIONS[lang].form;
  const formattedDate = new Intl.DateTimeFormat(tReceipt.dateLocale, {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(receipt.submittedAt);

  const lines = [
    tReceipt.confirmedKicker.toUpperCase(),
    '========================================',
    `${tReceipt.folioLabel}: ${receipt.folio}`,
    `${tReceipt.submittedOnLabel}: ${formattedDate}`,
    `${tReceipt.applicantLabel}: ${receipt.fullName}`,
    `${tReceipt.emailLabel}: ${receipt.email}`,
    `${tReceipt.deptLabel}: ${receipt.department}`,
    `${tReceipt.categoryModalityLabel}: ${tForm.categories[receipt.category]} · ${tForm.modalities[receipt.modality]}`,
    `${tReceipt.challengeTitleLabel}: ${receipt.challengeTitle}`,
  ];

  if (receipt.teammates.trim()) {
    lines.push(`${tReceipt.teamMembersLabel}: ${receipt.teammates.trim()}`);
  }

  lines.push('========================================');
  lines.push(TRANSLATIONS[lang].footer.copyright);
  return lines.join('\n');
}
