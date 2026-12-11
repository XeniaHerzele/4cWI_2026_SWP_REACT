import { useState } from 'react'
import Button from './Button.tsx'
import styles from './taskItem.module.css'

export interface TaskItemProps {
  title: string
  priority?: string
}

export default function TaskItem({ title, priority = 'Normal' }: TaskItemProps) {
  const [isDone, setIsDone] = useState(false)

  return (
    <div className={`${styles.taskItem} ${isDone ? styles.done : ''}`}>
      <h2>
        <span className={styles.titleStar}>☆</span> {title}{' '}
        <span className={styles.titleStar}>☆</span>
      </h2>
      <p className={styles.priority}>Priority: {priority}</p>
      <Button onClick={() => setIsDone(!isDone)}>
        {isDone ? '↶ un-star' : 'star-complete ✓'}
      </Button>
    </div>
  )
}
