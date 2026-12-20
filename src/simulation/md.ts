export interface Stats {
  temperature: number
  pressure: number
  energy: number
}

export type SimMode = 'normal' | 'diffusion'

export class Simulation {
  n: number
  L: number // розмір квадратної комірки
  dt = 0.005 // крок часу
  rc = 2.5 // радіус обрізання взаємодії
  epsilon = 1 // сила взаємодії
  targetT: number // задана температура
  thermostatOn = true
  mode: SimMode // НОВЕ: режим симуляції

  x: Float64Array
  y: Float64Array
  vx: Float64Array
  vy: Float64Array
  fx: Float64Array
  fy: Float64Array
  type: Uint8Array // НОВЕ: тип частинки (0 або 1)
  potential = 0
  virial = 0

  constructor(n: number, L: number, targetT: number, mode: SimMode = 'normal') {
    this.n = n
    this.L = L
    this.targetT = targetT
    this.mode = mode
    this.x = new Float64Array(n)
    this.y = new Float64Array(n)
    this.vx = new Float64Array(n)
    this.vy = new Float64Array(n)
    this.fx = new Float64Array(n)
    this.fy = new Float64Array(n)
    this.type = new Uint8Array(n)
    this.initPositions()
    this.initVelocities()
    this.computeForces()
  }

  // Частинки на початку стоять у вузлах сітки
  private initPositions() {
    const cols = Math.ceil(Math.sqrt(this.n))
    const d = this.L / cols
    for (let i = 0; i < this.n; i++) {
      this.x[i] = ((i % cols) + 0.5) * d
      this.y[i] = (Math.floor(i / cols) + 0.5) * d
      // НОВЕ: у режимі дифузії ліва половина це тип 0, права це тип 1
      this.type[i] = this.mode === 'diffusion' && i % cols >= cols / 2 ? 1 : 0
    }
  }

  // Випадкові напрямки швидкостей, модуль відповідає температурі
  private initVelocities() {
    const speed = Math.sqrt(2 * this.targetT)
    let sx = 0
    let sy = 0
    for (let i = 0; i < this.n; i++) {
      const a = Math.random() * 2 * Math.PI
      this.vx[i] = speed * Math.cos(a)
      this.vy[i] = speed * Math.sin(a)
      sx += this.vx[i]
      sy += this.vy[i]
    }
    // прибираємо рух усієї системи як цілого
    for (let i = 0; i < this.n; i++) {
      this.vx[i] -= sx / this.n
      this.vy[i] -= sy / this.n
    }
  }

  // Сили між частинками (потенціал Леннарда-Джонса)
  computeForces() {
    this.fx.fill(0)
    this.fy.fill(0)
    this.potential = 0
    this.virial = 0
    const L = this.L
    const rc2 = this.rc * this.rc
    const eCut = 4 * this.epsilon * (Math.pow(this.rc, -12) - Math.pow(this.rc, -6))

    for (let i = 0; i < this.n - 1; i++) {
      for (let j = i + 1; j < this.n; j++) {
        let dx = this.x[i] - this.x[j]
        let dy = this.y[i] - this.y[j]
        // періодичні межі: беремо найближче зображення
        dx -= L * Math.round(dx / L)
        dy -= L * Math.round(dy / L)
        const r2 = dx * dx + dy * dy
        if (r2 < rc2 && r2 > 1e-12) {
          const inv2 = 1 / r2
          const inv6 = inv2 * inv2 * inv2
          const f = 24 * this.epsilon * inv2 * (2 * inv6 * inv6 - inv6)
          this.fx[i] += f * dx
          this.fy[i] += f * dy
          this.fx[j] -= f * dx
          this.fy[j] -= f * dy
          this.potential += 4 * this.epsilon * (inv6 * inv6 - inv6) - eCut
          this.virial += f * r2
        }
      }
    }
  }

  // Один крок: velocity Verlet
  step() {
    const { dt, n, L } = this
    for (let i = 0; i < n; i++) {
      this.vx[i] += 0.5 * dt * this.fx[i]
      this.vy[i] += 0.5 * dt * this.fy[i]
      this.x[i] += dt * this.vx[i]
      this.y[i] += dt * this.vy[i]
      // якщо частинка вилетіла, вона з'являється з протилежного боку
      this.x[i] -= L * Math.floor(this.x[i] / L)
      this.y[i] -= L * Math.floor(this.y[i] / L)
    }
    this.computeForces()
    for (let i = 0; i < n; i++) {
      this.vx[i] += 0.5 * dt * this.fx[i]
      this.vy[i] += 0.5 * dt * this.fy[i]
    }
    if (this.thermostatOn) this.applyThermostat()
  }

  // Термостат: підштовхує температуру до заданої
  private applyThermostat() {
    const t = this.stats().temperature
    if (t < 1e-9) return
    const tau = 0.1
    const lambda = Math.sqrt(1 + (this.dt / tau) * (this.targetT / t - 1))
    for (let i = 0; i < this.n; i++) {
      this.vx[i] *= lambda
      this.vy[i] *= lambda
    }
  }

  // Зміна розміру комірки (об'єму)
  setVolume(newL: number) {
    const k = newL / this.L
    for (let i = 0; i < this.n; i++) {
      this.x[i] *= k
      this.y[i] *= k
    }
    this.L = newL
    this.computeForces()
  }

  // НОВЕ: відсоток змішування (0 % це частинки розділені, 100 % це рівномірно змішані)
  mixing(): number {
    let total0 = 0
    let right0 = 0
    for (let i = 0; i < this.n; i++) {
      if (this.type[i] === 0) {
        total0++
        if (this.x[i] > this.L / 2) right0++
      }
    }
    if (total0 === 0) return 0
    return Math.min(100, (200 * right0) / total0)
  }

  stats(): Stats {
    let kinetic = 0
    for (let i = 0; i < this.n; i++) {
      kinetic += 0.5 * (this.vx[i] * this.vx[i] + this.vy[i] * this.vy[i])
    }
    const temperature = kinetic / this.n
    const area = this.L * this.L
    const pressure = (this.n * temperature + this.virial / 2) / area
    const energy = (kinetic + this.potential) / this.n
    return { temperature, pressure, energy }
  }
}