import { useState } from "react";
import { Link } from "react-router-dom";

export default function ProductsPage() {
    const [activeType, setActiveType] = useState(0);

    const roomTypes = [
        {
            name: "共食生活",
            subtitle: "共享廚房 / 餐桌 / 鄰里交流",
            area: "適合 6–12 人共同使用",
            planImage: "平面地面層-04.png",
            roomImage: "移工.png",
            modelUrl:
                "https://app.speckle.systems/projects/e3045e4794/models/751da7e297?embedToken=e11eb909da0aedffdd7c4106c1717dd55aa612faec#embed=%7B%22isEnabled%22%3Atrue%7D",
            description:
                "以共享餐桌與廚房作為生活核心，讓長者、移工與鄰里可以透過日常吃飯、備餐與聊天自然建立關係。",
        },
        {
            name: "安靜陪伴",
            subtitle: "閱讀角 / 休息區 / 低干擾停留",
            area: "適合短暫停留與安靜陪伴",
            planImage: "平面地面層-05.png",
            roomImage: "短期.png",
            modelUrl:
                "https://app.speckle.systems/projects/e3045e4794/models/2373f8dad0?embedToken=c35156240e0b04cc8f08ba9f3f2859b706cc23274d#embed=%7B%22isEnabled%22%3Atrue%7D",
            description:
                "提供低干擾的閱讀、休息與陪伴空間，讓使用者可以各自安靜，也能在視線與距離中感受到彼此存在。",
        },
        {
            name: "彈性居住",
            subtitle: "模組房型 / 臨時住宿 / 照顧支援",
            area: "適合短住、共居與照護支援",
            planImage: "平面地面層-06.png",
            roomImage: "長期.png",
            modelUrl:
                "https://app.speckle.systems/projects/e3045e4794/models/1697234d68?embedToken=5fac72fbd3ebf26d38c7898bd39f8b61bcbe2f3c45#embed=%7B%22isEnabled%22%3Atrue%7D",
            description:
                "依照不同居住需求提供可調整的房型組合，支援短期住宿、長期共居與照護服務之間的彈性轉換。",
        },
    ];

    const currentRoom = roomTypes[activeType];

    return (
        <main style={styles.page}>
            <header style={styles.header}>
                <Link to="/" style={styles.backLink}>
                    ← 回到主頁
                </Link>
            </header>

            <section style={styles.hero}>
                <p style={styles.kicker}>PRODUCTS / LIVING MODES</p>
                <h1 style={styles.title}>三種生活模式與房型介紹</h1>
                <p style={styles.text}>
                    這裡可以放共食生活、安靜陪伴、彈性居住，以及不同房型、家具模組與平面配置的介紹。
                </p>
            </section>

            <section style={styles.unitSection}>
                <div style={styles.unitHeader}>
                    <p style={styles.kickerDark}>ROOM TYPE SWITCH</p>
                    <h2 style={styles.unitTitle}>不同生活模式切換</h2>

                    <div style={styles.typeTabs}>
                        {roomTypes.map((room, index) => (
                            <button
                                key={room.name}
                                type="button"
                                onClick={() => setActiveType(index)}
                                style={{
                                    ...styles.typeTab,
                                    background: activeType === index ? "#1f1f1f" : "transparent",
                                    color: activeType === index ? "#F5F1E8" : "#1f1f1f",
                                }}
                            >
                                {room.name}
                            </button>
                        ))}
                    </div>
                </div>

                <div style={styles.unitGrid}>
                    <div style={styles.leftColumn}>
                        <div style={styles.infoPanel}>
                            <p style={styles.roomLabel}>{currentRoom.subtitle}</p>
                            <h3 style={styles.roomName}>{currentRoom.name}</h3>
                            <p style={styles.roomArea}>{currentRoom.area}</p>
                            <p style={styles.roomDescription}>{currentRoom.description}</p>
                        </div>

                        <div style={styles.planBox}>
                            <img
                                src={`/images/${currentRoom.planImage}`}
                                alt={`${currentRoom.name} 平面圖`}
                                style={styles.planImage}
                            />
                            <span style={styles.boxLabel}>平面圖</span>
                        </div>

                        <div style={styles.roomBox}>
                            <img
                                src={`/images/${currentRoom.roomImage}`}
                                alt={`${currentRoom.name} 室內空間模擬圖`}
                                style={styles.roomPreviewImage}
                            />
                            <span style={styles.boxLabel}>室內空間模擬圖</span>
                        </div>
                    </div>

                    <div style={styles.modelBox}>
                        <div style={styles.modelFrame}>
                            <iframe
                                key={currentRoom.name}
                                src={currentRoom.modelUrl}
                                title={`${currentRoom.name} 3D 模型展示區`}
                                style={styles.modelIframe}
                                loading="lazy"
                                allowFullScreen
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

    content: {
        padding: "80px",
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "24px",
    },

    card: {
        minHeight: "280px",
        padding: "32px",
        border: "2px solid #1f1f1f",
        background: "#F9DFB8",
        fontSize: "18px",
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
    objectFit: "contain",
    display: "block",
    padding: "18px",
    background: "#FFFDF8",
},

roomPreviewImage: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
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

modelPlaceholder: {
    textAlign: "center",
    fontSize: "22px",
    lineHeight: "1.8",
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

    modelIframe: {
        width: "100%",
        height: "100%",
        minHeight: "820px",
        border: "none",
        display: "block",
        background: "#FFFDF8",
    },

};
