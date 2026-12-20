export interface SimConfig {
  mode: 'normal' | 'diffusion'
  temperature: number // початкова, в умовних одиницях (0.1-2)
  volume: number // початковий розмір комірки (11-20)
  epsilon: number // початкова сила взаємодії (0.2-2)
  show: {
    temperature: boolean
    volume: boolean
    epsilon: boolean
  }
}

export interface Topic {
  id: string
  title: string
  description: string
  theory: string
  sim: SimConfig | null // null, якщо в темі немає симуляції
  observe: string[] // підказки «що спостерігати»
  moleculesLink: boolean // чи показувати кнопку переходу до 3D-молекул
}

export const topics: Topic[] = [
  {
    id: 'states',
    title: 'Агрегатні стани речовини',
    description: 'Тверде тіло, рідина та газ на рівні частинок.',
    theory:
      'Речовина може бути твердою, рідкою або газоподібною. Стан залежить від швидкості руху частинок та сил між ними. [Тут буде текст теорії]',
    sim: {
      mode: 'normal',
      temperature: 0.1,
      volume: 14,
      epsilon: 1,
      show: { temperature: true, volume: false, epsilon: false },
    },
    observe: [
      'Спочатку речовина холодна: частинки лише тремтять на місці (тверде тіло).',
      'Повільно підвищуйте температуру: частинки починають переміщатися (рідина).',
      'При високій температурі частинки літають вільно (газ).',
    ],
    moleculesLink: false,
  },
  {
    id: 'phase',
    title: 'Фазові переходи',
    description: 'Плавлення та кипіння.',
    theory: '[Тут буде текст теорії]',
    sim: {
      mode: 'normal',
      temperature: 0.2,
      volume: 14,
      epsilon: 1,
      show: { temperature: true, volume: false, epsilon: false },
    },
    observe: [
      'Нагрівайте речовину і знайдіть температуру, при якій упорядкована структура руйнується (плавлення).',
      'Продовжуйте нагрівати: частинки розлітаються по всьому об’єму (кипіння).',
      'Охолодіть речовину і подивіться, чи частинки знову збираються докупи.',
    ],
    moleculesLink: false,
  },
  {
    id: 'gas-laws',
    title: 'Газові закони',
    description: 'Як тиск залежить від температури та об’єму.',
    theory: '[Тут буде текст теорії]',
    sim: {
      mode: 'normal',
      temperature: 0.8,
      volume: 20,
      epsilon: 0.3,
      show: { temperature: true, volume: true, epsilon: false },
    },
    observe: [
      'Зменшуйте об’єм: частинок стає тісніше, а тиск P зростає.',
      'Підвищуйте температуру при незмінному об’ємі: тиск P теж зростає.',
      'Порівняйте обидва досліди і сформулюйте закономірність.',
    ],
    moleculesLink: false,
  },
  {
    id: 'diffusion',
    title: 'Дифузія',
    description: 'Самовільне змішування частинок.',
    theory: '[Тут буде текст теорії]',
    sim: {
      mode: 'diffusion',
      temperature: 0.8,
      volume: 20,
      epsilon: 0.3,
      show: { temperature: true, volume: false, epsilon: false },
    },
    observe: [
      'Спочатку сині частинки ліворуч, а червоні праворуч.',
      'Спостерігайте, як вони самі змішуються: відсоток змішування зростає.',
      'Зменшіть температуру і порівняйте, чи змішування стало повільнішим.',
    ],
    moleculesLink: false,
  },
  {
    id: 'forces',
    title: 'Міжмолекулярні взаємодії',
    description: 'Як сила притягання впливає на стан речовини.',
    theory: '[Тут буде текст теорії]',
    sim: {
      mode: 'normal',
      temperature: 0.4,
      volume: 14,
      epsilon: 0.3,
      show: { temperature: true, volume: false, epsilon: true },
    },
    observe: [
      'При слабкому притяганні частинки поводяться як газ.',
      'Збільшуйте силу взаємодії: частинки починають злипатися в групи.',
      'Порівняйте, як одна й та сама температура діє на слабку та сильну взаємодію.',
    ],
    moleculesLink: false,
  },
  {
    id: 'structure',
    title: 'Будова молекул',
    description: 'Склад, довжини зв’язків і кути в молекулах.',
    theory: '[Тут буде текст теорії]',
    sim: null,
    observe: [],
    moleculesLink: true,
  },
]