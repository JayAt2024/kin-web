// 今安记（Kin Health）英文文案字典
import type { Copy } from './copy.zh'

export const en: Copy = {
  nav: {
    sectionFeatures: 'Features',
    sectionPrivacy: 'Privacy',
    sectionPro: 'Pro',
    sectionFaq: 'FAQ',
    status: 'iPhone · local-first',
    privacyPolicy: 'Privacy Policy',
    termsOfService: 'Terms of Service',
    openMenu: 'Open menu',
    ariaHome: 'Kin Health home',
    brand: 'Kin Health',
    ariaNav: 'Main navigation',
    langLabel: '中文',
  },
  hero: {
    eyebrow: 'KINHEALTH · FAMILY HEALTH RECORDS',
    titleLine1: 'Your family’s health,',
    titlePre: 'kept in your ',
    titleAccent: 'own hands',
    titlePost: '.',
    lead: 'Chronic condition profiles, daily measurements, medications, and visits. No account needed and no server connection — everything is written only to this iPhone.',
    primaryCta: 'See what it can do',
    secondaryCta: 'Read the privacy policy',
    facts: ['No account', 'No server', 'No third-party SDK', 'Export anytime'],
    badgeStoreTitle: 'Local sandbox storage',
    badgeStoreSub: 'SwiftData · No cloud sync',
    badgeReminderTitle: '08:00 medication reminder',
    badgeReminderSub: 'Daily · Local notification',
    badgeReminderState: 'On',
    phoneAlt: 'Kin Health conditions screen: member profiles, key metrics, and control targets',
  },
  privacy: {
    titleLine1: 'Health data',
    titleLine2: 'shouldn’t be a commodity.',
    lead: 'Most health apps sync your data to the cloud. Kin Health takes the opposite direction: nothing collected, nothing uploaded, nothing analyzed — not even a channel left open to transmit data.',
    link: 'Read the full privacy policy',
    rows: [
      { label: 'Cloud account', value: 'None created', ok: false },
      { label: 'Server connection', value: 'None exists', ok: false },
      { label: 'Analytics / ad SDKs', value: 'None integrated', ok: false },
      { label: 'Third-party analytics', value: 'Not used', ok: false },
      { label: 'Data storage', value: 'On-device app sandbox', ok: true },
    ],
    footnote:
      'All data (members, conditions, records, plans, photos, and activity logs) is kept only in the app sandbox on your device. The developer has no access.',
  },
  features: {
    titleLine1: 'One iPhone,',
    titleLine2: 'holding the whole family’s records.',
    lead: 'From the first diagnosis, to morning-and-evening blood pressure readings, to the next follow-up visit reminder — scattered health details come together into one quiet, clear record.',
    items: [
      {
        title: 'Profiles for every family member',
        desc: 'A separate profile for each person: relationship, birthday, avatar, and a personal theme color. Allergies, blood type, and emergency notes come first, visible at a glance during a visit.',
      },
      {
        title: 'Chronic condition files & trends',
        desc: 'Hypertension, diabetes, hyperuricemia and more — monitoring metrics and target ranges preset from Chinese or US guidelines. Control rates and trend charts are summarized automatically.',
      },
      {
        title: 'Timeline health records',
        desc: 'Routine checkups, prenatal visits, symptoms, medications, rehabilitation, and follow-up visits — six record categories grouped by month, with filtering, search, and photo attachments.',
      },
      {
        title: 'Medication reminders & visit plans',
        desc: 'Multiple reminder times, custom repeat rules, and end dates. Local notifications remind you on time, let you snooze, and make it easy to log a dose after the fact.',
      },
      {
        title: 'Export & import',
        desc: 'Export a single condition file as JSON and save it to Files or send it via AirDrop. Switching phones, backups, or handing records to a doctor — always your call.',
      },
      {
        title: 'Activity log & reference standards',
        desc: 'Every change to members, records, and conditions is logged locally, so you can trace who changed what, and when.',
      },
    ],
  },
  showcase: {
    titleLine1: 'Keeping records is the quietest',
    titleLine2: 'way to care for your family.',
    lead: 'No complex dashboards, no nagging red dots. Open the app and you see your family’s real health history.',
    screens: [
      {
        title: 'Conditions & targets',
        desc: 'Each member’s key metrics and control targets on one screen — see at a glance where things stand.',
        alt: 'Kin Health conditions screen: member profiles, key metrics, and control targets',
      },
      {
        title: 'Records',
        desc: 'A timeline grouped by month — filter it and see what the past six months held.',
        alt: 'Kin Health records screen: a health records timeline grouped by month',
      },
      {
        title: 'Plans & reminders',
        desc: 'What time to take medication today, which doctor next week — all in one list.',
        alt: 'Kin Health reminders screen: active medication reminders',
      },
      {
        title: 'Family members',
        desc: 'One profile for each of you — add them once, switch anytime, one place for the whole family.',
        alt: 'Kin Health members screen: family member health profiles',
      },
    ],
  },
  pro: {
    titleLine1: 'Unlock the complete',
    titleLine2: 'family record.',
    lead: 'Free users can start recording right away. Pro paid subscribers unlock unlimited members and condition files, plus medication reminders, visit plans, and file export — made for the long work of caring for a family.',
    perks: [
      'Unlimited family members',
      'Unlimited condition files',
      'Medication reminders & visit plans',
      'Condition file export & import',
    ],
    freeLabel: 'Free users',
    proLabel: 'Pro subscribers',
    freeLimits: [
      '1 family member',
      '2 condition files per member',
      '1 plan in total (medication reminders & visit plans share the quota)',
      '2 reminder times per plan',
      'Condition file export & import unavailable',
      'Members, conditions, and plans beyond the quota are read-only',
    ],
    note: 'Actual plans, pricing, and trial periods are as shown on the App Store page.',
    cardSub: 'Everything unlocked, built for a family.',
    cta: 'Coming to the App Store',
    cardFoot: 'Subscriptions are managed by the App Store and can be canceled anytime in Settings → Apple Account → Subscriptions.',
  },
  faq: {
    titleLine1: 'Things you',
    titleLine2: 'might want to know.',
    note: 'Kin Health is a health records tool — it is not a medical device and does not provide diagnosis or medical advice. In an emergency, seek medical care immediately or call emergency services.',
    items: [
      {
        q: 'The reminder didn’t ring?',
        a: 'Check that iOS allows notifications in Settings → Notifications → Kin Health; make sure the plan is active and its bell is on; and confirm the “until” end date hasn’t passed. Reminders rely on system local notifications and may not fire when the device is off or the system clears notifications.',
      },
      {
        q: 'Where is my data stored? Does the app connect to the internet?',
        a: 'All data and photos are kept in the app sandbox on your device (SwiftData) and never pass through any server. The app uploads nothing, collects nothing, and has no channel to third-party analytics. iCloud Backup is performed by iOS itself; whether to enable it is up to you.',
      },
      {
        q: 'How do I move data to a new phone?',
        a: 'Enable iCloud Backup and restore the whole device, or export the condition file as JSON on the old device and import it on the new one via “Import condition file”. Uninstalling the app permanently deletes all local data — export backups regularly.',
      },
      {
        q: 'Can deleting a member or record be undone?',
        a: 'No. Deleting members, conditions, or records is permanent; the app asks for a second confirmation to reduce accidental deletion. Export important data first.',
      },
      {
        q: 'Are the reference ranges in the app medical advice?',
        a: 'No. Preset metrics and target ranges for conditions come from public guidelines (China / US). They are references for recording and display only, not tailored to any individual, and do not constitute diagnosis, treatment, or medication advice. Always follow your doctor for health decisions.',
      },
      {
        q: 'Why does the theme color change?',
        a: 'The app’s theme color follows the current member’s theme setting. Switch members and the interface color changes with them, so you can tell at a glance whose record you are in.',
      },
    ],
    closingLine1: 'Start today,',
    closingLine2: 'keep health in your own hands.',
    closingPrimary: 'Read the privacy policy',
    closingSecondary: 'View the terms of service',
  },
  footer: {
    taglineLine1: 'An iPhone records tool that keeps your family’s health data at home.',
    brand: 'Kin Health',
    copyright: 'Independent developer',
    made: 'Made for iPhone · Data stays on device',
    taglineLine2: 'No uploads, no tracking, no noise.',
    productTitle: 'Product',
    featuresLink: 'Features',
    faqLink: 'FAQ',
    legalTitle: 'Legal',
    privacyLink: 'Privacy Policy',
    termsLink: 'Terms of Service',
    disclaimerLink: 'Disclaimer',
    contactLabel: 'Contact',
    noteTitle: 'Notes',
    noteText:
      'Kin Health is a personal and family health records tool — not a medical device, and it does not provide diagnosis or medical advice.',
  },
  legal: {
    back: 'Back to home',
    toc: 'CONTENTS',
    disclaimer:
      'Kin Health is a personal and family health records tool — not a medical device, and it does not provide diagnosis, treatment, or medication advice. If you have questions about this document, please contact the developer through the app’s distribution channel.',
    viewPrivacy: 'View the privacy policy',
    viewTerms: 'View the terms of service',
    viewDisclaimer: 'View the disclaimer',
  },
  lightbox: {
    hint: 'Click any screenshot to zoom in',
    zoomAria: 'Zoom in screenshot',
    close: 'Close',
  },
}
