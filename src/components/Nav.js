import { array_url } from "./Url/url"
import ArrayObjects from "./ArrayObjects"
import NavSearch from "./Form/NavSearch"
import Dropbox from "./Dropbox"
import Theme from "./Theme"
import styles from "./style/Nav.module.css"

function Nav() {
    return(
        <nav className={styles.menu}>
            <Dropbox obj={<ArrayObjects obj={"link"} arrayVal={array_url} />} />
            <NavSearch/>
            <Theme />
        </nav>
    )
}

export default Nav