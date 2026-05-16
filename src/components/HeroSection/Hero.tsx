import css from "./Hero.module.css";
import { FaArrowRight, FaStar } from "react-icons/fa";

const Hero = () => {
  return (
    <section className={css.heroSection}>
      <div className={css.container}>
        <div className={css.heroLayout}>
          <div className={css.heroLeft}>
            <span className={css.heroBadge}>Już wkrótce w Polsce</span>
            <h1 className={css.heroTitle}>
              Koniec z chaosem.<br />
              Czas na Sweatly.
            </h1>
            <p className={css.heroSubtitle}>
              Kalendarz, klienci i płatności dla trenerów personalnych — w jednym
              miejscu.
            </p>
            <div className={css.heroCtaWrapper}>
              <a href="#waitlist" className={css.heroCta}>
                Zapisz się na betę <FaArrowRight />
              </a>
              <span className={css.heroCtaNote}>
                Bezpłatny dostęp dla pierwszych 20 trenerów
              </span>
            </div>
            <div className={css.heroFeedback}>
              <span className={css.stars}>
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
              </span>
              <p className={css.feedbackText}>Oszczędzam 5 godzin tygodniowo</p>
            </div>
          </div>

          <div className={css.heroRight}>
            <div className={css.mockCard}>
              <div className={css.mockHeader}>
                <p className={css.mockTitle}>Dzisiaj - harmonogram</p>
                <span className={css.mockPill}>3 sesje</span>
              </div>

              <div className={css.clientList}>
                <div className={css.clientRow}>
                  <span className={css.avatar}>AK</span>
                  <div className={css.clientMeta}>
                    <p className={css.clientName}>Anna Kowalska</p>
                    <p className={css.clientTime}>09:00 - Silownia</p>
                  </div>
                  <span className={`${css.clientStatus} ${css.statusPaid}`}>
                    Opłacone
                  </span>
                </div>

                <div className={css.clientRow}>
                  <span className={css.avatar}>MP</span>
                  <div className={css.clientMeta}>
                    <p className={css.clientName}>Michał Piotrowski</p>
                    <p className={css.clientTime}>12:30 - Online</p>
                  </div>
                  <span className={`${css.clientStatus} ${css.statusPaid}`}>
                    Opłacone
                  </span>
                </div>

                <div className={css.clientRow}>
                  <span className={css.avatar}>DS</span>
                  <div className={css.clientMeta}>
                    <p className={css.clientName}>Dominik Sowa</p>
                    <p className={css.clientTime}>18:15 - Dom klienta</p>
                  </div>
                  <span className={`${css.clientStatus} ${css.statusNew}`}>
                    Nowa
                  </span>
                </div>
              </div>

              <div className={css.mockStats}>
                <div className={css.statCard}>
                  <p className={css.statLabel}>Przychód</p>
                  <p className={css.statValue}>640 PLN</p>
                </div>
                <div className={css.statCard}>
                  <p className={css.statLabel}>Klienci</p>
                  <p className={css.statValue}>18 aktywnych</p>
                </div>
                <div className={css.statCard}>
                  <p className={css.statLabel}>Frekwencja</p>
                  <p className={css.statValue}>96%</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;