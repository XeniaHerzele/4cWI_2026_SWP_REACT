import type { ReactNode } from 'react'
import styles from './button.module.css'

type Props = {
  children: ReactNode
  onClick: () => void
}

export default function Button({ children, onClick }: Props) {
  return (
    <button className={styles.button} onClick={onClick} type="button">
      {children}
    </button>
  )
}