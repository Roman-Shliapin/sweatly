import css from "./Problems.module.css";
import { LuCalendarX, LuDollarSign, LuMessageCircle, LuTrendingUp } from "react-icons/lu";

const problems = [
    {
        id: 1,
        icon: LuMessageCircle,
        title: "WhatsApp zamiast systemu",
        desc: "Umawiasz treningi przez wiadomości, potwierdzasz ręcznie i gubisz terminy w setkach czatów.",
    },
    {
        id: 2,
        icon: LuDollarSign,
        title: "Ścigasz klientów po pieniądze",
        desc: "Przypominasz o płatności ręcznie. Niezręcznie, czasochłonnie i zawsze za późno.",
    },
    {
        id: 3,
        icon: LuCalendarX,
        title: "Odwołania w ostatniej chwili",
        desc: "Klient odwołuje godzinę przed treningiem. Brak systemu kar i automatycznych przypomnień.",
    },
    {
        id: 4,
        icon: LuTrendingUp,
        title: "Nie wiesz ile zarabiasz",
        desc: "Przychody liczysz w głowie albo w Excelu. Nie wiadomo który klient jest najbardziej dochodowy.",
    },
];

const Problems = () => {
    return (
        <section className={css.problemSection} id="problem">
            <div className={css.container}>
                <div className={css.sectionHead}>
                    <span className={css.sectionLabel}>Problem</span>
                    <h2 className={css.sectionTitle}>Brzmi znajomo?</h2>
                </div>
                <div className={css.problemGrid}>
                    {problems.map((problem) => (
                        <div key={problem.id} className={css.problemCard}>
                            <span className={css.problemIcon}><problem.icon /></span>
                            <h3 className={css.problemTitle}>{problem.title}</h3>
                            <p className={css.problemDesc}>{problem.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
};

export default Problems;