import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import RhinoModelViewer from "./RhinoModelViewer.jsx";

const furnitureTypes = [
    {
        id: "bedroom-cabinet",
        name: "臥室系統櫃",
        subtitle: "收納 / 隔簾 / 照護輔助",
        area: "適合收納、隔間與照護輔助",
        detailImage: "隔簾.png",
        contextImage: "臥室系統櫃-使用情境.png",
        modelPath: "/models/臥室系統櫃.3dm",
        description:
            "以系統櫃整合收納、拉簾與日常照護用品，讓臥室在休息、陪伴與整理之間保持彈性。",
    },
    {
        id: "herbal-cabinet",
        name: "藥膳櫃",
        subtitle: "藥品 / 食材 / 備餐工具",
        area: "適合藥品、食材與備餐工具收納",
        detailImage: "藥膳櫃.png",
        contextImage: "藥膳櫃-使用情境.png",
        modelPath: "/models/藥膳櫃.3dm",
        description:
            "將藥品、食材與簡易備餐機能集中，支援照護者快速拿取，也讓日常補給更清楚安全。",
    },
    {
        id: "wash-cabinet",
        name: "盥洗櫃",
        subtitle: "衛浴 / 清潔 / 照護用品",
        area: "適合衛浴、清潔與照護用品整合",
        detailImage: "廁所.png",
        contextImage: "盥洗櫃-使用情境.png",
        modelPath: "/models/盥洗櫃.3dm",
        description:
            "整合盥洗、清潔與照護用品的收納需求，讓移動、拿取與使用流程更順手。",
    },
];

export default function FurniturePage() {
    const { furnitureId } = useParams();
    const initialType = useMemo(
        () => Math.max(0, furnitureTypes.findIndex((item) => item.id === furnitureId)),
        [furnitureId]
    );
    const [activeType, setActiveType] = useState(initialType);
    const currentFurniture = furnitureTypes[activeType];

    return (
        <main style={styles.page}>
            <header style={styles.header}>
                <Link to="/" style={styles.backLink}>
                    ← 回到主頁
                </Link>
            </header>

            <section style={styles.hero}>
                <p style={styles.kicker}>PRODUCTS / FURNITURE MODULES</p>
                <h1 style={styles.title}>三種家具模組介紹</h1>
                <p style={styles.text}>
                    這裡可以放臥室系統櫃、藥膳櫃與盥洗櫃的細部說明，以及各自獨立的 3D 模型展示。
                </p>
            </section>

            <section style={styles.unitSection}>
                <div style={styles.unitHeader}>
                    <p style={styles.kickerDark}>FURNITURE SWITCH</p>
                    <h2 style={styles.unitTitle}>不同家具模組切換</h2>

                    <div style={styles.typeTabs}>
                        {furnitureTypes.map((item, index) => (
                            <button
                                key={item.id}
                                type="button"
                                onClick={() => setActiveType(index)}
                                style={{
                                    ...styles.typeTab,
                                    background: activeType === index ? "#1f1f1f" : "transparent",
                                    color: activeType === index ? "#F5F1E8" : "#1f1f1f",
                                }}
                            >
                                {item.name}
                            </button>
                        ))}
                    </div>
                </div>

                <div style={styles.unitGrid}>
                    <div style={styles.leftColumn}>
                        <div style={styles.infoPanel}>
                            <p style={styles.roomLabel}>{currentFurniture.subtitle}</p>
                            <h3 style={styles.roomName}>{currentFurniture.name}</h3>
                            <p style={styles.roomArea}>{currentFurniture.area}</p>
                            <p style={styles.roomDescription}>{currentFurniture.description}</p>
                        </div>

                        <div style={styles.planBox}>
                            <img
                                src={`/images/${currentFurniture.contextImage}`}
                                alt={`${currentFurniture.name} 使用情境圖`}
                                style={styles.roomPreviewImage}
                            />
                            <span style={styles.boxLabel}>使用情境圖</span>
                        </div>

                        <div style={styles.roomBox}>
                            <img
                                src={`/images/${currentFurniture.detailImage}`}
                                alt={`${currentFurniture.name} 家具實景圖`}
                                style={styles.planImage}
                            />
                            <span style={styles.boxLabel}>家具實景圖</span>
                        </div>
                    </div>

                    <div style={styles.modelBox}>
                        <div style={styles.modelFrame}>
                            <RhinoModelViewer
                                key={currentFurniture.id}
                                modelPath={currentFurniture.modelPath}
                                title={`${currentFurniture.name} 3D 模型展示區`}
                            />
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}

const styles = {
    page: {
        minHeight: "100vh",
        background: "#F5F1E8",
        color: "#1f1f1f",
        fontFamily: "system-ui, 'Segoe UI', sans-serif",
    },
    header: {
        height: "72px",
        padding: "0 56px",
        display: "flex",
        alignItems: "center",
        background: "#F9DFB8",
        borderBottom: "1px solid rgba(31,31,31,0.15)",
    },
    backLink: {
        color: "#1f1f1f",
        textDecoration: "none",
        fontSize: "16px",
        fontWeight: 700,
    },
    hero: {
        padding: "120px 80px",
        background: "#8A3B08",
        color: "#F5F1E8",
    },
    kicker: {
        fontSize: "13px",
        letterSpacing: "0.22em",
        color: "#F3D58D",
        marginBottom: "24px",
    },
    title: {
        fontSize: "64px",
        lineHeight: "1",
        margin: 0,
        color: "#F5F1E8",
    },
    text: {
        marginTop: "32px",
        maxWidth: "760px",
        fontSize: "20px",
        lineHeight: "1.8",
    },
    kickerDark: {
        fontSize: "13px",
        letterSpacing: "0.22em",
        color: "#8A3B08",
        marginBottom: "18px",
    },
    unitSection: {
        padding: "56px 64px 120px",
        background: "#F5F1E8",
    },
    unitHeader: {
        marginBottom: "40px",
    },
    unitTitle: {
        fontSize: "42px",
        lineHeight: "1.1",
        margin: "0 0 28px",
        color: "#1f1f1f",
    },
    typeTabs: {
        display: "flex",
        gap: "18px",
        alignItems: "center",
    },
    typeTab: {
        minWidth: "120px",
        height: "42px",
        border: "2px solid #1f1f1f",
        background: "transparent",
        fontSize: "15px",
        fontWeight: 700,
        cursor: "pointer",
    },
    unitGrid: {
        display: "grid",
        gridTemplateColumns: "minmax(320px, 0.82fr) minmax(0, 1.55fr)",
        gap: "28px",
        padding: "28px",
        background: "#EFE8DA",
        borderRadius: "28px",
        border: "1px solid rgba(31,31,31,0.08)",
        boxShadow: "0 22px 54px rgba(31,31,31,0.08)",
    },
    leftColumn: {
        display: "grid",
        gridTemplateRows: "auto minmax(260px, 1fr) minmax(260px, 1fr)",
        gap: "20px",
    },
    infoPanel: {
        padding: "30px",
        background: "#FFFDF8",
        border: "1px solid rgba(31,31,31,0.08)",
        borderRadius: "20px",
        boxShadow: "0 14px 30px rgba(31,31,31,0.06)",
    },
    roomLabel: {
        fontSize: "14px",
        color: "#8A3B08",
        letterSpacing: "0.08em",
        marginBottom: "12px",
    },
    roomName: {
        fontSize: "32px",
        margin: "0 0 12px",
    },
    roomArea: {
        fontSize: "16px",
        fontWeight: 700,
        marginBottom: "18px",
    },
    roomDescription: {
        fontSize: "17px",
        lineHeight: "1.8",
    },
    planBox: {
        position: "relative",
        minHeight: "300px",
        border: "1px solid rgba(31,31,31,0.08)",
        borderRadius: "20px",
        background: "#FFFDF8",
        overflow: "hidden",
        boxShadow: "0 14px 30px rgba(31,31,31,0.06)",
    },
    roomBox: {
        position: "relative",
        minHeight: "300px",
        border: "1px solid rgba(31,31,31,0.08)",
        borderRadius: "20px",
        background: "#FFFDF8",
        overflow: "hidden",
        boxShadow: "0 14px 30px rgba(31,31,31,0.06)",
    },
    planImage: {
        width: "100%",
        height: "100%",
        objectFit: "cover",
        display: "block",
        padding: "0",
        background: "#FFFDF8",
    },
    roomPreviewImage: {
        width: "100%",
        height: "100%",
        objectFit: "cover",
        display: "block",
        padding: "0",
        background: "#FFFDF8",
    },
    boxLabel: {
        position: "absolute",
        left: "18px",
        top: "18px",
        padding: "8px 12px",
        background: "rgba(255,255,255,0.9)",
        border: "1px solid rgba(31,31,31,0.14)",
        borderRadius: "10px",
        fontSize: "14px",
        fontWeight: 700,
        boxShadow: "0 8px 18px rgba(31,31,31,0.08)",
    },
    modelBox: {
        display: "flex",
        alignItems: "stretch",
        justifyContent: "center",
    },
    modelFrame: {
        width: "100%",
        minHeight: "820px",
        overflow: "hidden",
        borderRadius: "24px",
        border: "1px solid rgba(31,31,31,0.08)",
        background: "#FFFDF8",
        boxShadow: "0 18px 40px rgba(31,31,31,0.08)",
    },
};
