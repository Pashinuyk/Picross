import styles from './CSS/LowerMenu.module.css'


const LowerMenu = (props) => {
    return (
        <>
        <hr />
          <div className={styles.Menu}>
            <button disabled={props.lvlNum == 0 ? true : false} 
                    onClick={() => props.changer(props.lvlNum-1)}>
                      {'<'}
            </button>
            <button disabled={props.lvlNum == props.maxLvl-1 ? true : false}
                    onClick={() => props.changer(props.lvlNum+1)}>
                      {'>'}
            </button>
          </div>
        </>  
    )
}

export default LowerMenu;