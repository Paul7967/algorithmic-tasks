import styles from './UseDebounce.module.css';

function UseDebounce() {
  return (
    <div className={styles.container}>
      <h2 className={styles.title}>UseDebounce Hook</h2>
      <p className={styles.description}>
        Реализация кастомного хука useDebounce для отложенного выполнения функции.
      </p>
      <div className={styles.content}>
        <p>Здесь будет реализация хука useDebounce.</p>
      </div>
    </div>
  );
}

export default UseDebounce;

