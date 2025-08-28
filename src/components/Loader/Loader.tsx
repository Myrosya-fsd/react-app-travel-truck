import React from "react";
import styles from "./Loader.module.css";

const Loader: React.FC = () => {
  return (
    <div>
      <h2>Loading...</h2>
      <span className={styles.loader}></span>
    </div>
  );
};

export default Loader;
