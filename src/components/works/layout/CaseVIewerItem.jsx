import React from 'react';
import styles from 'src/assets/styled/case.module.css';

const CaseVIewerItem = ({
    id,
    beforeSrc,
    afterSrc,
    tab
}) => {

    if(id !== tab) return null;

    return (
        <div className={styles.viewers}>
            <div className={styles.viewer}>
                <p className={styles.subject}>Before</p>
                <div className={styles.inner}>
                    <iframe 
                        src={beforeSrc} 
                        className={styles.iframe}
                        frameborder="0"
                        title="Before 페이지 미리보기"
                    />
                </div>
            </div>

            <div className={styles.viewer}>
                <p className={styles.subject}>After</p>
                <div className={styles.inner}>
                    <iframe 
                        src={afterSrc} 
                        className={styles.iframe}
                        frameborder="0" 
                        title="After 페이지 미리보기"
                    />
                </div>
            </div>
        </div>
    );
};

export default CaseVIewerItem;