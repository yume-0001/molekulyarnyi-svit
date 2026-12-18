export interface Topic {
  id: string
  title: string
  description: string
  theory: string
}

export const topics: Topic[] = [
  {
    id: 'states',
    title: 'Агрегатні стани речовини',
    description: 'Тверде тіло, рідина та газ на рівні частинок.',
    theory:
      'Речовина може бути твердою, рідкою або газоподібною. Стан залежить від швидкості руху частинок та сил між ними. [Тут буде текст теорії]',
  },
  {
    id: 'gas-laws',
    title: 'Газові закони',
    description: 'Як тиск залежить від температури та об’єму.',
    theory: '[Тут буде текст теорії]',
  },
  {
    id: 'diffusion',
    title: 'Дифузія',
    description: 'Самовільне змішування частинок.',
    theory: '[Тут буде текст теорії]',
  },
]