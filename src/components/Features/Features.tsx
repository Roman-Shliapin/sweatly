import { LuBell, LuCalendar, LuCreditCard, LuUser } from "react-icons/lu";
import css from "./Features.module.css";

const features = [
    {
        id: 1,
        icon: <LuCalendar />,
        title: "Kalendarz i rezerwacje",
        desc: "Klient sam wybiera wolny termin z Twojego kalendarza. Bez pisania, bez potwierdzania — po prostu działa.",
    },
    {
        id: 2,
        icon: <LuCreditCard />,
        title: "Płatności i pakiety",
        desc: "Sprzedaj pakiet 10 treningów. System automatycznie odlicza zajęcia i przypomni o wykupieniu nowego.",
    },
    {
        id: 3,
        icon: <LuBell />,
        title: "Automatyczne przypomnienia",
        desc: "SMS i e-mail do klienta 24h i 2h przed treningiem. Odwołania według Twoich zasad.",
    },
    {
        id: 4,
        icon: <LuUser />,
        title: "CRM klientów",
        desc: "Historia treningów, notatki, postępy. Wszystko w jednym profilu klienta.",
    },
];

const Features = () => {
    return (
        <section className={css.featuresSection} id="features">
            <div className={css.container}>
                <div className={css.sectionHead}>
                    <span className={css.sectionLabel}>Funkcje</span>
                    <h2 className={css.sectionTitle}>Jeden panel. Cały biznes.</h2>
                </div>
                <div className={css.featuresGrid}>
                    {features.map((feature) => (
                        <div key={feature.id} className={css.featureCard}>
                            <span className={css.featureIcon}>{feature.icon}</span>
                            <h3 className={css.featureTitle}>{feature.title}</h3>
                            <p className={css.featureDesc}>{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;