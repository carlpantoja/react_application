import styles from "../components/style/Footer.module.css"

function Footer() {
    return(
        <footer id={styles.footer}>
            <span>Carlos Pantoja</span>
            <i className="fa fa-github"></i>
        </footer>
    )
}

export default Footer