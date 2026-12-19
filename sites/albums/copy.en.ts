import type { Copy } from './copy.zh'

// Albums Cleaner 英文文案字典
const en: Copy = {
  nav: {
    brand: 'Albums Cleaner',
    ariaHome: 'Albums Cleaner home',
    ariaNav: 'Page navigation',
    openMenu: 'Open menu',
    privacyPolicy: 'Privacy',
    termsOfService: 'Terms',
    sectionFeatures: 'Features',
    sectionPro: 'Pro',
    sectionFaq: 'FAQ',
    status: 'iOS 17+ · iPhone / iPad',
  },
  hero: {
    eyebrow: 'ALBUMS CLEANER · LIBRARY CLEANUP',
    titleLine1: 'Mark what you keep.',
    titleLine2: 'Clean up the rest.',
    lead: 'Cleanup is split into steps: mark important items, find duplicates, pull text out of screenshots, then confirm what to delete. Every step waits for your selection, and anything you marked stays protected.',
    primaryCta: 'See how it works',
    secondaryCta: 'Privacy',
    facts: ['Runs entirely on device', 'No photo uploads', 'Important items protected'],
    badge: 'On-device · No uploads',
  },
  steps: {
    eyebrow: 'HOW IT WORKS',
    titleLine1: 'Four steps,',
    titleLine2: 'all visible.',
    lead: 'Start from the library overview, then work through the steps you enable. Turn off any step you do not want.',
    items: [
      {
        title: 'Mark important items',
        desc: 'Double-tap to mark photos and videos you want to keep. Marked items are skipped by duplicate matching and cleanup.',
      },
      {
        title: 'Duplicate groups',
        desc: 'Similar photos are grouped automatically. Pick what to keep and what to delete group by group.',
      },
      {
        title: 'Text recognition',
        desc: 'Pull the text out of a screenshot before you delete it, then copy or review it later.',
      },
      {
        title: 'Trash and results',
        desc: 'Preview everything before deleting; iOS asks once more. Deleted items stay in Recently Deleted for 30 days.',
      },
    ],
    settingsTitle: 'Tune how strict matching is',
    settingsDesc:
      'Loose, balanced or strict: the stricter the setting, the more alike items must be to be grouped together. Individual steps can be switched off for the current run.',
    strictness: ['Loose', 'Balanced', 'Strict'],
  },
  showcase: {
    eyebrow: 'SCREENS',
    title: 'What it looks like',
    lead: 'From the overview to the result, each screen does one thing.',
    screens: [
      { title: 'Library overview', desc: 'See how many photos and videos you have, and how much space they take.' },
      { title: 'Mark important', desc: 'Double-tap to protect what you keep; later steps skip it.' },
      { title: 'Duplicates', desc: 'Similar photos sit side by side; choose the keeper in each group.' },
      { title: 'Text recognition', desc: 'Text inside screenshots becomes copyable, so the original can go.' },
      { title: 'Trash', desc: 'One last preview, then hand the deletion to iOS.' },
    ],
    hint: 'Tap a screenshot to enlarge',
  },
  privacy: {
    eyebrow: 'PRIVACY',
    titleLine1: 'Your photos never leave this device.',
    titleLine2: '',
    lead: 'Duplicate matching, text recognition and deletion all happen locally. No photo uploads, no collected results, no account required.',
    points: [
      { title: 'Photo access only', desc: 'Used to measure space, find duplicates and read text — nothing else.' },
      { title: 'Results stay local', desc: 'Recognised text is stored on your device for copying and review.' },
      { title: 'You confirm deletion', desc: 'Every deletion needs your selection and the system prompt, and stays recoverable in Recently Deleted.' },
    ],
  },
  pro: {
    eyebrow: 'PRO',
    titleLine1: 'Buy once,',
    titleLine2: 'clean as often as you like.',
    lead: 'Pro unlocks everything permanently. No subscription, no auto-renewal.',
    benefits: [
      'Unlimited cleanups',
      'Important items always protected',
      'Screenshot text recognition and review',
      'On-device, with no photo or text uploads',
    ],
    note: 'Pricing is shown on the App Store; purchases and restores are handled by Apple.',
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Frequently asked',
    items: [
      {
        q: 'Could it delete something important?',
        a: 'Items you mark as important are skipped during matching and cleanup. Deletion also requires your group-by-group selection and a system confirmation.',
      },
      {
        q: 'Can I recover deleted photos?',
        a: 'Yes. Deleted photos go to Recently Deleted in the Photos app and can be restored within 30 days.',
      },
      {
        q: 'Are my photos uploaded?',
        a: 'No. Matching, text recognition and deletion all run on your device. Photos are never uploaded, and recognized text is never collected.',
      },
      {
        q: 'Is Pro a subscription?',
        a: 'No. Pro is a one-time purchase that unlocks everything permanently, with no auto-renewal.',
      },
      {
        q: 'Which devices are supported?',
        a: 'iPhone and iPad running iOS 17 or later.',
      },
    ],
  },
  footer: {
    productTitle: 'Product',
    legalTitle: 'Legal',
    features: 'Features',
    pro: 'Pro',
    faq: 'FAQ',
    privacy: 'Privacy policy',
    terms: 'Terms of service',
    disclaimer: 'Disclaimer',
    note: 'Photo access is used only for space stats, duplicate matching, text recognition and deletion. Data stays on device.',
    copyright: 'Made by JayTech',
    backHome: 'Back home',
  },
  lightbox: {
    close: 'Close',
    hint: 'Tap a screenshot to enlarge',
    zoomAria: 'Enlarge screenshot',
  },
  legal: {
    back: 'Back to home',
    toc: 'Contents',
    disclaimer:
      'This page is a legal document that applies only to the Albums Cleaner app and this site. If anything is unclear, reach us through App Support on the App Store product page.',
    viewTerms: 'Read the terms of service',
    viewDisclaimer: 'Read the disclaimer',
    viewPrivacy: 'Read the privacy policy',
  },
}

export default en
