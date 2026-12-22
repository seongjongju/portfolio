import React, { useState } from 'react';
import styles from 'src/assets/styled/case.module.css';
import { caseDatas, tabs } from 'src/data/caseData';
import CaseVIewerItem from './CaseVIewerItem';

const CaseViewer = () => {
    const [isTab, setIsTab] = useState(tabs[0]);

    const handleClickTabBtn = (el) => {
        if(el !== isTab) setIsTab(el);
    };

    return (
        <>
            <div className={styles.tabbtns}>
                {
                    tabs.map(tab => (
                        <button
                            key={tab}
                            className={`${styles.tabbtn} ${tab === isTab ? styles.active : ''}`}
                            onClick={() => handleClickTabBtn(tab)}
                        >
                            {tab}
                        </button>
                    ))
                }
            </div>
            
            {
                caseDatas.map(item => (
                    <CaseVIewerItem 
                        key={item.id}
                        id={item.id}
                        beforeSrc={item.beforeSrc}
                        afterSrc={item.afterSrc}
                        tab={isTab}
                    />
                ))
            }
        </>
    );
};

export default CaseViewer;