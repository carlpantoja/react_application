import styles from "./style/Dialog.module.css"

function Dialog({ref, obj}) {
    const closeDialog = () => {
        if(ref.current) ref.current.close()
    }

    return(
        <dialog ref={ref}>
            <div className={styles.close}>
                <button className={styles.btnClose} onClick={closeDialog}><i className="fa fa-close"></i></button>
            </div>
            <div className={styles.dialogContent}>
                {obj}
            </div>
        </dialog>
    )
}

export default Dialog