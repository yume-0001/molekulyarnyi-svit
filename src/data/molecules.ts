export interface MoleculeInfo {
  label: string
  value: string
}

export interface Molecule {
  id: string
  name: string
  formula: string
  xyz: string
  info: MoleculeInfo[]
}

export const molecules: Molecule[] = [
  {
    id: 'water',
    name: 'Вода',
    formula: 'H₂O',
    xyz: `3
water
O 0.000 0.000 0.000
H 0.759 0.588 0.000
H -0.759 0.588 0.000`,
    info: [
      { label: 'Довжина зв’язку O–H', value: '0,96 Å' },
      { label: 'Кут H–O–H', value: '104,5°' },
    ],
  },
  {
    id: 'methane',
    name: 'Метан',
    formula: 'CH₄',
    xyz: `5
methane
C 0.000 0.000 0.000
H 0.629 0.629 0.629
H -0.629 -0.629 0.629
H -0.629 0.629 -0.629
H 0.629 -0.629 -0.629`,
    info: [
      { label: 'Довжина зв’язку C–H', value: '1,09 Å' },
      { label: 'Кут H–C–H', value: '109,5°' },
    ],
  },
  {
    id: 'co2',
    name: 'Вуглекислий газ',
    formula: 'CO₂',
    xyz: `3
carbon dioxide
O -1.160 0.000 0.000
C 0.000 0.000 0.000
O 1.160 0.000 0.000`,
    info: [
      { label: 'Довжина зв’язку C=O', value: '1,16 Å' },
      { label: 'Кут O=C=O', value: '180°' },
    ],
  },
  {
    id: 'ammonia',
    name: 'Аміак',
    formula: 'NH₃',
    xyz: `4
ammonia
N 0.000 0.000 0.000
H 0.936 0.000 -0.380
H -0.468 0.810 -0.380
H -0.468 -0.810 -0.380`,
    info: [
      { label: 'Довжина зв’язку N–H', value: '1,01 Å' },
      { label: 'Кут H–N–H', value: '106,7°' },
    ],
  },
  {
    id: 'ethanol',
    name: 'Етанол',
    formula: 'C₂H₅OH',
    xyz: `9
ethanol
C 1.188 -0.383 0.000
C 0.000 0.553 0.000
O -1.187 -0.247 0.000
H -1.924 0.385 0.000
H 2.099 0.231 0.000
H 1.118 -1.009 0.887
H 1.118 -1.009 -0.887
H -0.023 1.181 0.885
H -0.023 1.181 -0.885`,
    info: [
      { label: 'Довжина зв’язку C–C', value: '1,51 Å' },
      { label: 'Довжина зв’язку C–O', value: '1,43 Å' },
      { label: 'Довжина зв’язку O–H', value: '0,97 Å' },
    ],
  },
]