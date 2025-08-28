import React from "react";
import { useNavigate } from "react-router-dom";
import styles from "./NotFoundPage.module.css";

const NotFoundPage: React.FC = () => {
  const navigate = useNavigate();

  const goBack = (): void => {
    navigate(-1);
  };

  return (
    <main className={styles.mainContainer}>
      <h2 className={styles.title}>Not found...</h2>
      <button className={styles.goBackBtn} onClick={goBack}>
        Go Back
      </button>
    </main>
  );
};

export default NotFoundPage;
