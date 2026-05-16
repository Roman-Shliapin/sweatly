import css from "./Footer.module.css";

const Footer = () => {
    return (
        <footer className={css.footer}>
            <div className={css.container}>
                <p className={css.logo}>
                    Sweat<span className={css.logoPrimary}>ly</span>
                </p>
                <p className={css.copy}>© 2025 Sweatly. Budowane z 🇵🇱</p>
            </div>
        </footer>
    );
};

export default Footer;