import { array_url } from "./url"
import { Link } from "react-router-dom"
import Dropbox from "./Dropbox"
import Theme from "./Theme"
import styles from "./style/Nav.module.css"

function Nav() {
    return(
        <nav className={styles.menu}>
            <Dropbox obj={array_url.map(item => <Link key={item.id} to={item.url}>{item.title}</Link>)} />

            <Theme />
        </nav>
    )
}

export default Nav