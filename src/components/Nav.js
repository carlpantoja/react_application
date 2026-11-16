import { array_url } from "./url"
import Dropbox from "./Dropbox"
import Theme from "./Theme"
import styles from "./style/Nav.module.css"

function Nav() {
    return(
        <nav className={styles.menu}>
            <Dropbox obj={array_url.map(item => <a key={item.id} href={item.path}>{item.title}</a>)} />

            <Theme />
        </nav>
    )
}

export default Nav