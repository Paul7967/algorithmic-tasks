import styles from './HomePage.module.css';

function HomePage() {
  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Добро пожаловать!</h2>
      <p className={styles.description}>
        Это приложение для решения задач на React.
      </p>
      <div className={styles.content}>
        <p>Здесь будут отображаться ваши React задачи.</p>
      </div>
    </div>
  );
}

export default HomePage;

