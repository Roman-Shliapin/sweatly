import css from "./Header.module.css"

const Header = () => {
    return (
        <header className={css.header}>
            <div className={css.container}>
                <a href="#" className={css.logo}>Sweat<span className={css.logoPrimary}>ly</span></a>
                <nav className={css.headerNav}>
                    <ul className={css.navList}>
                        <li className={css.navListItem}>
                            <a href="#features" className={css.navListItemLink}>Funkcje</a>
                        </li>
                        <li className={css.navListItem}>
                            <a href="#pricing" className={css.navListItemLink}>Cennik</a>
                        </li>
                        <li className={css.navListItem}>
                            <a href="#waitlist" className={css.navListItemCta}>Zapisz się</a>
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    );
};

export default Header;