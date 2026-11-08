import Dropbox from "./Dropbox"
import Theme from "./Theme"
import styles from "./style/Nav.module.css"

function Nav() {
    return(
        <nav className={styles.menu}>
            <Dropbox />

            <div>
                <h6>Alterar Tema</h6>
                <Theme />
            </div>
        </nav>
    )
}

export default Nav