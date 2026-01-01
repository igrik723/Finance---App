
import { useProfile } from "../../../../hooks/useProfile";
import { Loader } from "../../../UI/Loader/Loader";
import styles from './Profile.module.scss'

export function Profile() {
    const { data, isLoading } = useProfile()
    
    return (
        <div className={styles.profile}>
            {isLoading ? (
                <Loader/>
            ) : (
                    <div className={styles.textWrapper}>
                        <div className={styles.text}>
                            <p className={styles.textName}>{data?.user.name}</p>
                            <p className={styles.textEmail}>{data?.user.email}</p>
                        </div>

                        <div className={styles.icon}>
                                {data?.user.name?.charAt(0) || 'A'}
                        </div>
                    </div>
            )}
        </div>
    )
}