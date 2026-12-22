import React from 'react';
import styles from 'src/assets/styled/case.module.css';
import CaseViewer from './CaseViewer';

const Case = () => {
    return (
        <div>
            <CaseViewer />

            <div className={styles.info}>
                <h4 className={styles.title}>외주 프로젝트 공용 UI 구조 및 반응형 개선</h4>

                <ul className={styles.list}>
                    <li className={styles.list_item}>
                        <h5 className={styles.list_title}>Background</h5>
                        <ul className={styles.detail}>
                            <li className={styles.desc}>
                                외주 프로젝트 진행 시 자사 솔루션의 로그인, 회원가입, 게시판, 상담신청 폼을 가져와 사용하고 있었습니다. 
                                기존 코드의 반응형 문제와 반복되는 유지보수 작업을 줄이기 위해 공용 UI의 마크업과 CSS 구조를 개선했습니다.
                            </li>
                        </ul> {/* .detail : end */}
                    </li> {/* .list_item : end */}
                    <li className={styles.list_item}>
                        <h5 className={styles.list_title}>Problem</h5>
                        <ul className={styles.detail}>
                            <li className={styles.desc}>
                                테이블 기반 구조로 인한 반응형 대응의 어려움
                            </li>
                            <li className={styles.desc}>
                                긴 콘텐츠와 고정 너비 요소로 인한 레이아웃 깨짐
                            </li>
                            <li className={styles.desc}>
                                태그 선택자 사용으로 인한 스타일 충돌 가능성
                            </li>
                            <li className={styles.desc}>
                                프로젝트별 스타일 수정 및 유지보수의 어려움
                            </li>
                        </ul> {/* .detail : end */}
                    </li> {/* .list_item : end */}
                    <li className={styles.list_item}>
                        <h5 className={styles.list_title}>Solution</h5>
                        <ul className={styles.detail}>
                            <li className={styles.desc}>
                                기존 문제점을 정리하고 내부 회의를 통해 개선 방향 제안
                            </li>
                            <li className={styles.desc}>
                                레이아웃 용도로 사용된 테이블을 리스트 구조로 변경
                            </li>
                            <li className={styles.desc}>
                                화면 크기와 콘텐츠 길이를 고려한 반응형 작업
                            </li>
                            <li className={styles.desc}>
                                BEM 네이밍 규칙을 적용하여 스타일 적용 범위 구분
                            </li>
                            <li className={styles.desc}>
                                CSS를 영역별로 구분하고 주석 정리
                            </li>
                        </ul> {/* .detail : end */}
                    </li> {/* .list_item : end */}
                    <li className={styles.list_item}>
                        <h5 className={styles.list_title}>Result</h5>
                        <ul className={styles.detail}>
                            <li className={styles.desc}>
                                일부 외주 프로젝트에 개선된 공용 UI 적용
                            </li>
                            <li className={styles.desc}>
                                모바일 환경에서 발생하던 레이아웃 깨짐 개선
                            </li>
                            <li className={styles.desc}>
                                긴 콘텐츠와 입력 요소에 대한 대응 개선
                            </li>
                            <li className={styles.desc}>
                                프로젝트별 스타일 수정 및 UI 재사용이 수월해짐
                            </li>
                            <li className={styles.desc}>
                                코드 가독성 및 유지보수 편의성 개선
                            </li>
                        </ul> {/* .detail : end */}
                    </li> {/* .list_item : end */}
                    <li className={styles.list_item}>
                        <h5 className={styles.list_title}>Takeaways</h5>
                        <ul className={styles.detail}>
                            <li className={styles.desc}>
                                초기 마크업 구조에 따라 반응형 작업의 난이도가 달라진다는 점
                            </li>
                            <li className={styles.desc}>
                                화면 크기뿐만 아니라 콘텐츠 길이도 고려해야 한다는 점
                            </li>
                            <li className={styles.desc}>
                                여러 프로젝트에서 재사용할 수 있는 코드 설계의 중요성
                            </li>
                            <li className={styles.desc}>
                                일관된 클래스 네이밍과 CSS 구조의 필요성
                            </li>
                        </ul> {/* .detail : end */}
                    </li> {/* .list_item : end */}
                </ul> {/* .list : end */}
            </div>
        </div>
    );
};

export default Case;