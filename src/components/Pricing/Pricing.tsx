import css from "./Pricing.module.css";
import { LuCheck } from "react-icons/lu";

const plans = [
    {
        id: 1,
        name: "Starter",
        price: "79",
        desc: "Idealny start dla trenera do 20 klientów",
        featured: false,
        features: [
            "Do 20 aktywnych klientów",
            "Kalendarz i rezerwacje online",
            "Przypomnienia e-mail",
            "Przyjmowanie płatności",
            "Podstawowe raporty",
        ],
    },
    {
        id: 2,
        name: "Pro",
        price: "149",
        desc: "Pełna automatyzacja dla rozwijającego się trenera",
        featured: true,
        features: [
            "Nieograniczona liczba klientów",
            "SMS + e-mail przypomnienia",
            "Pakiety treningowe + autopłatności",
            "CRM z historią i notatkami",
            "Analityka przychodów",
            "Priorytetowe wsparcie",
        ],
    },
];

const Pricing = () => {
  return (
    <section className={css.pricingSection} id="pricing">
      <div className={css.container}>
        <div className={css.sectionHead}>
          <span className={css.sectionLabel}>Cennik</span>
          <h2 className={css.sectionTitle}>Prosty cennik. Zero niespodzianek.</h2>
        </div>

        <div className={css.pricingGrid}>
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`${css.pricingCard} ${plan.featured ? css.pricingCardFeatured : ""}`}
            >
              {plan.featured && (
                <span className={css.featuredTag}>Najpopularniejszy</span>
              )}

              <div className={css.planHeader}>
                <p className={css.planName}>{plan.name}</p>
                <div className={css.planPrice}>
                  <span className={css.planPriceValue}>{plan.price}</span>
                  <span className={css.planPriceCurrency}>zł/mies</span>
                </div>
                <p className={css.planDesc}>{plan.desc}</p>
              </div>

              <ul className={css.planFeatures}>
                {plan.features.map((feature, index) => (
                  <li key={index} className={css.planFeatureItem}>
                    <LuCheck className={css.checkIcon} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#waitlist"
                className={`${css.planCta} ${plan.featured ? css.planCtaFeatured : css.planCtaOutline}`}
              >
                Zapisz się na betę
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;