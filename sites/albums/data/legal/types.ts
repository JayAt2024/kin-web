// 法务文档的数据结构与内容无关，三个页面共用
export interface LegalSection {
  id: string
  title: string
  items: string[]
}

export interface LegalDoc {
  eyebrow: string
  title: string
  updated: string
  intro: string
  sections: LegalSection[]
  closing: string
}
