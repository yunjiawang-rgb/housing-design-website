import { Link } from "react-router-dom";

export default function AboutPage() {
    return (
        <main style={styles.page}>
            <header style={styles.header}>
                <Link to="/" style={styles.backLink}>
                    ← 回到主頁
                </Link>
            </header>

            <section style={styles.section}>
                <p style={styles.kicker}>ABOUT</p>
                <h1 style={styles.title}>A Part, Not Apart</h1>
                <p style={styles.text}>
                    這裡可以放更多品牌願景、空間生成 diagram、角色關係圖與設計說明。
                </p>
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

    section: {
        padding: "120px 80px",
    },

    kicker: {
        fontSize: "13px",
        letterSpacing: "0.22em",
        color: "#8A3B08",
        marginBottom: "20px",
    },

    title: {
        fontSize: "72px",
        lineHeight: "1",
        margin: 0,
    },

    text: {
        marginTop: "32px",
        maxWidth: "720px",
        fontSize: "20px",
        lineHeight: "1.8",
    },
};
