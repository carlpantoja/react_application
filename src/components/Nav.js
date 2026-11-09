import Dropbox from "./Dropbox"
import Theme from "./Theme"
import styles from "./style/Nav.module.css"

function Nav() {
    return(
        <nav className={styles.menu}>
            <Dropbox />

            <Theme />
        </nav>
    )
}

export default Nav