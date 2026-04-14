import React from "react";
import styles from './Navbar.module.css'

const Navbar = () => {
  return (
    <nav className={styles.navbar}>
      <div className={styles["nav-left"]}>
        <a href="#">Home</a>
        <a href="#">About</a>
        <a href="#">Contact</a>
        <a href="#">Email</a>
      </div>

      <h2 style={{color:'white'}}>JOB PORTAL</h2>

      <div className={styles["nav-right"]}>
        <button className={styles.login}>Login/Register</button>
        <button className={styles["contact-btn"]}>Contact Us</button>
      </div>
    </nav>
  );
};

export default Navbar;