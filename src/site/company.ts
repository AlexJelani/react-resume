// One place for the business details shown across the site.
// The legal name must match the D-U-N-S record exactly (Apple checks it).
export const company = {
    legalName: 'ALEXANDER CLOUD CONSULTANT',
    displayName: 'Alexander Cloud Consultant',
    japaneseName: 'アレキサンダークラウドコンサルティング',
    founder: 'Jelani Alexander',
    location: 'Aichi, Japan',
    logo: '/logo512.png',
    linkedinCompany: 'https://www.linkedin.com/company/alexander-cloud-consulting/',
    email: 'jelani@alexandercloudconsultant.com',
    supportEmail: 'support@alexandercloudconsultant.com',
    linkedin: 'https://www.linkedin.com/in/jelani-alexander/',
    github: 'https://github.com/AlexJelani',
};

// Mightlight Labs is the studio name for the apps. ALEXANDER CLOUD CONSULTANT
// stays the legal operator in every policy and on the stores' developer details.
export const studio = {
    name: 'Mightlight Labs',
    mark: '/brand/mightlight-mark.svg',
    markOnDark: '/brand/mightlight-mark-on-dark.svg',
    logoOnDark: '/brand/mightlight-labs-horizontal-dark.svg',
};

export const janetsLight = {
    name: "Janet's Light",
    tagline: 'Catch it early. Keep shining.',
    icon: '/apps/janets-light/icon.png',
    supportEmail: company.supportEmail,
    policyDate: 'November 4, 2026',
};

export const clearly = {
    name: 'Clearly',
    tagline: 'English pronunciation coach for Japanese speakers.',
    taglineJa: '日本語を話す人のための英語発音コーチ',
    icon: '/apps/clearly/icon.png',
    supportEmail: company.supportEmail,
    policyDate: 'November 9, 2026',
    policyDateJa: '2026年11月9日',
    playSubscriptions:
        'https://play.google.com/store/account/subscriptions?package=com.alexandercloudconsultant.clearly',
};

export const oishiscan = {
    name: 'OishiScan',
    tagline: 'Read Japanese food labels in English.',
    icon: '/apps/oishiscan/icon.png',
    supportEmail: company.supportEmail,
    policyDate: 'December 10, 2026',
    termsDate: 'November 23, 2026',
    freeScansPerDay: 3,
    proFairUsePerDay: 50,
    proMonthly: '¥980 a month',
    proYearly: '¥7,800 a year',
    trialDays: 7,
    tripPass: '¥1,480',
    tripPassDays: 30,
};

// Milestub's own site has its home page, web app and policy pages.
export const milestub = {
    name: 'Milestub',
    tagline: 'Know before your points expire.',
    icon: '/apps/milestub/icon.png',
    play: 'https://play.google.com/store/apps/details?id=com.mightlightlabs.milestub',
    // Becomes https://milestub.mightlightlabs.com once that address opens.
    site: 'https://milestub-app.web.app',
    privacy: 'https://milestub-90f6e.web.app/privacy',
    deleteAccount: 'https://milestub-90f6e.web.app/delete-account',
};
