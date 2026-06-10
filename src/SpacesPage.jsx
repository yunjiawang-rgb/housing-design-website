import { Link } from "react-router-dom";

export default function SpacesPage() {
    return (
        <main style={styles.page}>
            <header style={styles.header}>
                <Link to="/" style={styles.backLink}>
                    ← 回到主頁
                </Link>
            </header>

            <section style={styles.hero}>
                <p style={styles.kicker}>PUBLIC SPACES</p>
                <h1 style={styles.title}>不同公共空間的仔細介紹</h1>
                <p style={styles.text}>
                    這裡可以放共享廚房、共居客廳、祈禱空間、走廊、半戶外空間等公共生活場景的詳細說明。
                </p>
            </section>

            <section style={styles.content}>
                <article style={styles.card}>
                    <h2>共享廚房</h2>
                    <p>
                        以共食作為關係開始的地方，讓照顧與陪伴自然發生在日常生活中。
                    </p>
                </article>

                <article style={styles.card}>
                    <h2>共居客廳</h2>
                    <p>
                        提供聊天、休息、看電視與陪伴的公共生活場域。
                    </p>
                </article>

                <article style={styles.card}>
                    <h2>祈禱空間</h2>
                    <p>
                        提供移工在工作之外，能安靜停留、整理自身狀態的空間節點。
                    </p>
                </article>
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
        background: "#2E4365",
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
};
