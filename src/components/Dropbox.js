import { useRef } from "react";
import styles from "./style/Dropbox.module.css"

function Dropbox({obj}) {
    const contentRef = useRef(null)

    function showContent() {
        contentRef.current.style.display === "none" ? contentRef.current.style.display = "flex" : contentRef.current.style.display = "none"
    }

    return(
        <div className={styles.dropbox}>
            <i className="fa fa-bars" onClick={showContent}></i>
            <div className={styles.dropbox_content} ref={contentRef} style={{display: "none"}}>
                {obj}
            </div>
        </div>
    )
}

export default Dropbox