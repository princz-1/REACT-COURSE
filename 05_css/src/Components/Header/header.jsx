import styles from './header.module.css'

const header = () => {
  return (
    <div className={styles.header}>
        <h3>Prince</h3>
        <button className={styles.btn}>Login</button>
    </div>
  )
}

export default header
