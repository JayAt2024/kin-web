import type { Locale } from '@/i18n'

// 聚合首页文案：中文为默认，英文随系统语言或手动切换
const zh = {
  nav: {
    brand: 'JayTech',
    ariaHome: 'JayTech 首页',
    ariaNav: '站点导航',
    sites: '作品',
    about: '关于',
    langLabel: 'EN',
  },
  hero: {
    eyebrow: 'JAYTECH · 独立作品',
    titleLine1: '几个小工具，',
    titleLine2: '各自解决一件小事。',
    lead: '这里是我做的东西的入口。每个子站独立运行，只做一件事，然后把它做清楚。',
    facts: ['独立开发', 'iPhone 优先', '不接第三方追踪'],
    scrollCta: '看看有哪些',
  },
  list: {
    eyebrow: 'SITES',
    title: '全部作品',
    count: '个子站',
    live: '已上线',
    soon: '建设中',
    visit: '打开站点',
    soonHint: '即将开放',
  },
  about: {
    eyebrow: 'ABOUT',
    title: '一个人，几件长期做的事。',
    body: '我更喜欢把功能做小、把细节做足。每个作品都保持独立：独立的域名、独立的更新节奏，也独立承担自己的隐私说明。',
  },
  footer: {
    note: '各子站独立运营，隐私与条款以子站页面为准。',
    copyright: '独立开发者',
    made: 'Made by Jay',
  },
}

export type Copy = typeof zh

const en: Copy = {
  nav: {
    brand: 'JayTech',
    ariaHome: 'JayTech home',
    ariaNav: 'Site navigation',
    sites: 'Work',
    about: 'About',
    langLabel: '中文',
  },
  hero: {
    eyebrow: 'JAYTECH · INDEPENDENT WORK',
    titleLine1: 'A few small tools,',
    titleLine2: 'each solving one small thing.',
    lead: 'This is the entrance to what I build. Every sub-site runs on its own, does one job, and tries to do it clearly.',
    facts: ['Indie built', 'iPhone first', 'No third-party tracking'],
    scrollCta: 'See the list',
  },
  list: {
    eyebrow: 'SITES',
    title: 'All work',
    count: 'sites',
    live: 'Live',
    soon: 'In progress',
    visit: 'Open site',
    soonHint: 'Opening soon',
  },
  about: {
    eyebrow: 'ABOUT',
    title: 'One person, a few long-running things.',
    body: 'I prefer small features and careful details. Each project stays independent: its own domain, its own release rhythm, and its own privacy statement.',
  },
  footer: {
    note: 'Sub-sites are operated independently; their own pages govern privacy and terms.',
    copyright: 'Independent developer',
    made: 'Made by Jay',
  },
}

export const copy: Record<Locale, Copy> = { zh, en }
