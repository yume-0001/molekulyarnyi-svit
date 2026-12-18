import { useEffect, useRef } from 'react'
import * as $3Dmol from '3dmol'

interface Props {
  xyz: string
}

export default function MoleculeViewer({ xyz }: Props) {
  const boxRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const box = boxRef.current!
    const viewer = $3Dmol.createViewer(box, { backgroundColor: '#e2e8f0' })
    viewer.addModel(xyz, 'xyz')
    // атоми як кульки, зв'язки як палички
    viewer.setStyle({}, { stick: { radius: 0.15 }, sphere: { scale: 0.3 } })
    viewer.zoomTo()
    viewer.render()

    // очищення при зміні молекули або виході зі сторінки
    return () => {
      viewer.clear()
      box.innerHTML = ''
    }
  }, [xyz])

  return (
    <div
      ref={boxRef}
      style={{ width: '100%', height: '400px', position: 'relative' }}
      className="rounded-lg border border-slate-300"
    />
  )
}