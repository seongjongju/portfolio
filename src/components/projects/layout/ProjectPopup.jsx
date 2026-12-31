import React, { useEffect, useMemo, useState } from 'react';
import styles from 'src/assets/styled/projects.module.css';
import { useGsap } from 'src/context/GsapContext';
import { viewData } from 'src/data/viewData';
import PdfViewer from '../UI/PdfViewer';

const ProjectPopup = React.memo(({projectId, closePopup, popupActive}) => {
    const {isLenis} = useGsap();
    const [style, setStyle] = useState({
        opacity: "0",
        display: "none",
    });

    useEffect(() => {
        if(popupActive) {
            setStyle(prev => ({
                ...prev,
                display: "block",
            }));

            isLenis.stop();
            document.body.style.overflow = "hidden";

            const timerId = setTimeout(() => {
                setStyle(prev => ({
                    ...prev,
                    opacity: "1",
                }));
            }, 100);

            return () => {
                clearTimeout(timerId);
                isLenis.start();
                document.body.style.overflow = "auto";
            }
        } else {
            setStyle(prev => ({
                ...prev,
                opacity: "0",
            }));

            const timerId = setTimeout(() => {
                setStyle(prev => ({
                    ...prev,
                    display: "none",
                }));
            }, 400);

            return () => clearTimeout(timerId);
        }
    }, [popupActive]);

    const data = useMemo(() => {
        return viewData?.filter(data => data?.id === projectId)[0];
    }, [projectId]);

    if(!projectId || !popupActive) return;

    return (
        <div
            data-lenis-prevent="" 
            style={style}
            className={styles.popup}
        >
            <button 
                className={styles.close_btn}
                onClick={closePopup}
            >
                <span></span>
                <span></span>
            </button>

            <h2 className={styles.title}>{data?.title}</h2>
            {/* 상단 */}

            <video 
                className={styles.video}
                src={data?.src}
                autoPlay
                muted
                loop
                playsInline
            ></video>
            {/* 비디오 */}

            <div className={styles.group}>
                <h3 className={styles.subject}>개요</h3>
                <p className={styles.tagline}>
                    {data?.tagline?.split("\n").map((line, index) => (
                        <b key={index}>
                            {line}
                            <br />
                        </b>
                    ))}
                    <span>{data?.tagEx}</span>
                </p>

                <h4 className={styles.heading}>개발형태</h4>
                <p className={styles.ex}>{data?.role}</p>

                <h4 className={styles.heading}>URL</h4>
                <div className={styles.urls}>
                    <p className={styles.url_text}>
                        URL: <a href={data?.serviceUrl} target='_blank'>{data?.serviceUrl}</a>
                    </p>
                    {
                        //CoffeeOrderApp에서만 노출
                        data?.adminUrl &&
                        (
                            <p className={styles.url_text}>
                                AdminURL: <a href={data?.adminUrl} target='_blank'>{data?.adminUrl}</a>
                            </p>
                        )
                    }
                    {
                        //잔소리피하기 게임에서만 노출
                        data?.itchUrl &&
                        (
                            <p className={styles.url_text}>
                                URL: <a href={data?.itchUrl} target='_blank'>{data?.itchUrl}</a>
                            </p>
                        )
                    }
                    {
                        data?.githubUrl &&
                        (
                            <p className={styles.url_text}>
                                GitHub: <a href={data?.githubUrl} target='_blank'>{data?.githubUrl}</a>
                            </p>
                        )
                    }
                </div>
                
                {
                    //CineAi에서만 노출
                    data?.constraints !== undefined &&
                    (
                        <>
                            <h4 className={styles.heading}>프로젝트 제약 사항 및 안내</h4>
                            <p className={styles.tagline}>
                                {
                                    data?.constraints?.map((constraint) => (
                                        <span 
                                            style={{
                                                display: "block"
                                            }}
                                            key={constraint}
                                        >
                                            {constraint}
                                        </span>
                                    ))
                                }
                            </p>
                        </>
                    )
                }
                
                {
                    //CoffeeOrderApp에서만 노출
                    projectId === "project_1" &&
                    (
                        <>
                            <h4 className={styles.heading}>테스트 계정</h4>
                            <p className={styles.ex}>
                                userID: test1<br />
                                userPW: test123!
                            </p>
                            <p className={styles.ex}>
                                adminID: admin<br />
                                adminPW: 1234
                            </p>
                        </>
                    )
                }

                {
                    //프로젝트 기록 장에서만 노출
                    projectId === "project_5" &&
                    (
                        <>
                            <h4 className={styles.heading}>테스트 계정</h4>
                            <p className={styles.ex}>
                                ID: demo@example.com<br />
                                PW: demo123
                            </p>
                        </>
                    )
                }
            </div>
            {/* 개요 */}

            <div className={styles.group}>
                <h3 className={styles.subject}>TechStack</h3>
                <h4 className={styles.heading}>Frontend</h4>
                <ul className={styles.badges}>
                    {
                        data?.techStack?.frontend.map((badge) => (
                            <li
                                key={badge} 
                                className={styles.badge}
                            >
                                {badge}
                            </li>
                        ))
                    }
                </ul>
                
                {
                    data?.techStack?.backend !== undefined &&
                    (
                        <>
                            <h4 className={styles.heading}>Backend</h4>
                            <ul className={styles.badges}>
                                {
                                    data?.techStack?.backend.map((badge) => (
                                        <li
                                            key={badge} 
                                            className={styles.badge}
                                        >
                                            {badge}
                                        </li>
                                    ))
                                }
                            </ul>
                        </>
                    )
                }

                {
                    data?.techStack?.agents !== undefined &&
                    (
                        <>
                            <h4 className={styles.heading}>Agents</h4>
                            <ul className={styles.badges}>
                                {
                                    data?.techStack?.agents.map((badge) => (
                                        <li
                                            key={badge} 
                                            className={styles.badge}
                                        >
                                            {badge}
                                        </li>
                                    ))
                                }
                            </ul>
                        </>
                    )
                }
                
                {
                    data?.techStack?.CloudServices !== undefined &&
                    (
                        <>
                            <h4 className={styles.heading}>CloudServices</h4>
                            <ul className={styles.badges}>
                                {
                                    data?.techStack?.CloudServices.map((badge) => (
                                        <li
                                            key={badge} 
                                            className={styles.badge}
                                        >
                                            {badge}
                                        </li>
                                    ))
                                }
                            </ul>       
                        </>
                    )
                }
            </div>
            {/* 사용 기술 */}
            
            <div className={styles.group}>
                <h3 className={styles.subject}>주요 기능</h3>
                {
                    //CoffeeOrderApp에서만 노출되는 항목: User, Admin
                    //그 외의 노출되는 항목: Core
                    data?.features?.core !== undefined &&
                    (
                        <>
                            <ul className={styles.feat}>
                                {
                                    data?.features?.core?.map((feat) => (
                                        <li
                                            key={feat} 
                                            className={styles.feat_li}
                                        >
                                            {feat}
                                        </li>        
                                    ))
                                }
                            </ul>
                        </>
                    ) 
                }

                {
                    data?.features?.user !== undefined &&
                    (
                        <>
                            <h4 className={styles.heading}>User</h4>
                            <ul className={styles.feat}>
                                {
                                    data?.features?.user?.map((feat) => (
                                        <li
                                            key={feat} 
                                            className={styles.feat_li}
                                        >
                                            {feat}
                                        </li>        
                                    ))
                                }
                            </ul>
                        </>
                    )
                }
                
                {
                    data?.features?.admin !== undefined &&
                    (
                        <>
                            <h4 className={styles.heading}>Admin</h4>
                            <ul className={styles.feat}>
                                {
                                    data?.features?.admin?.map((feat) => (
                                        <li
                                            key={feat} 
                                            className={styles.feat_li}
                                        >
                                            {feat}
                                        </li>        
                                    ))
                                }
                            </ul>
                        </>
                    )
                }
            </div>
            {/* 주요 기능 */}
            
            {
                //잔소리 피하기 게임에서만 노출
                data?.aiWorkflow !== undefined && 
                (
                    <div className={styles.group}>
                        <h3 className={styles.subject}>작업 방식</h3>
                        <ul className={styles.feat}>
                            {
                                data?.aiWorkflow?.process.map((pro) => (
                                    <li
                                        key={pro} 
                                        className={styles.feat_li}
                                    >
                                        {pro}
                                    </li>      
                                ))
                            }
                        </ul>
                        <p className={styles.tagline}>{data?.aiWorkflow?.roleSplit}</p>
                        <h4 className={styles.heading}>실제 작업 프롬프트</h4>
                        <PdfViewer 
                            pdfUrl={data?.aiWorkflow?.pdf}
                            download={data?.aiWorkflow?.download}
                        />
                    </div>
                )
            }
            {/* 작업 방식 */}

            <div className={styles.group}>
                <h3 className={styles.subject}>핵심 기술적 의도 및 데이터 구조 고민</h3>
                {
                    data?.keyDecisions.map((decisions) => (
                        <div
                            key={decisions?.title}
                            className={styles.decisions_item}
                        >
                            <h5 className={styles.heading}>{decisions?.title}</h5>
                            <p className={styles.ex}>{decisions?.description}</p>
                            {
                                decisions?.exImg !== undefined &&
                                (
                                    <>
                                        <p 
                                            style={{
                                                padding: "0"
                                            }}
                                            className={styles.shoot_situ}
                                        >
                                            <strong>실제 알림 예시</strong>
                                        </p>
                                        <img 
                                            style={{
                                                width: "100%",
                                                maxWidth: "fit-content"
                                            }}
                                            src={decisions?.exImg} 
                                            alt="알림예시" 
                                        />
                                    </>
                                )
                            }
                        </div>
                    ))
                }
            </div>
            {/* 핵심 기술적 의도 및 데이터 구조 고민 */}
            
            {
                data?.troubleshooting !== undefined &&
                (
                    <div className={styles.group}>
                        <h3 className={styles.subject}>트러블슈팅</h3>
                        {
                            data?.troubleshooting.map((shoot, i) => (
                                <div 
                                    key={shoot.problem}
                                    className={styles.shoot_item}
                                >   
                                    <p className={styles.problem}>
                                        {i + 1}. {shoot.problem}
                                    </p>
                                    <p className={styles.shoot_situ}>
                                        <strong>[문제상황]</strong><br />
                                        {shoot.situation}
                                    </p>
                                    {
                                        shoot.cause !== undefined &&
                                        (
                                            <p className={styles.shoot_text}>
                                                <strong>[원인]</strong><br />
                                                {shoot.cause}
                                            </p>
                                        )
                                    }
                                    <p className={styles.shoot_text}>
                                        <strong>[해결방법]</strong><br />
                                        {shoot.solution}
                                    </p>
                                </div>
                            ))
                        }
                    </div>
                )
            }
            {/* 트러블슈팅 */}

            {
                data?.retrospective?.regret &&
                (
                    <div className={styles.group}>
                        <h3 className={styles.subject}>시행착오 및 아쉬운 점</h3>
                        {
                            data?.retrospective?.regret.map((regr) => (
                                <div 
                                    key={regr?.sorrow}
                                    className={styles.shoot_item}
                                >
                                    <h4 className={styles.heading}>{regr?.sorrow}</h4>
                                    <p 
                                        style={{
                                            paddingLeft: "0"
                                        }}
                                        className={styles.shoot_situ}>
                                        {regr?.cause}
                                    </p>
                                </div>
                            ))
                        }
                    </div>
                )
            }
            {/* 시행착오 및 아쉬운 점 */}
            
            <div className={styles.group}>
                <h3 className={styles.subject}>배운 점</h3>
                {
                    data?.retrospective?.KeyTakeaways.map((takeaway) => (
                        <div 
                            key={takeaway?.take}
                            className={styles.shoot_item}
                        >
                            <h4 className={styles.heading}>{takeaway?.take}</h4>
                            <p 
                                style={{
                                    paddingLeft: "0"
                                }}
                                className={styles.shoot_situ}>
                                {takeaway?.keyAways}
                            </p>
                        </div>
                    ))
                }
            </div>
            {/* 배운 점 */}
        </div>
    );
});

export default ProjectPopup;