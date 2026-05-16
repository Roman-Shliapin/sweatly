"use client";

import { useState } from "react";
import css from "./Waitlist.module.css";

const Waitlist = () => {
    const [email, setEmail] = useState("");
    const [sent, setSent] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        await fetch("/api/waitlist", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email }),
        });

        setLoading(false);
        setSent(true);
    };

    return (
        <section className={css.waitlistSection} id="waitlist">
            <div className={css.container}>
                <div className={css.waitlistBox}>
                    <span className={css.sectionLabel}>Beta</span>
                    <h2 className={css.waitlistTitle}>
                        Dołącz do listy oczekujących
                    </h2>
                    <p className={css.waitlistDesc}>
                        Pierwsze 20 trenerów otrzyma 3 miesiące za darmo.
                    </p>

                    {sent ? (
                        <p className={css.successMsg}>
                            ✓ Zapisano! Odezwiemy się przed premierą.
                        </p>
                    ) : (
                        <form onSubmit={handleSubmit} className={css.waitlistForm}>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="twoj@email.pl"
                                className={css.waitlistInput}
                                required
                            />
                            <button
                                type="submit"
                                className={css.waitlistBtn}
                                disabled={loading}
                            >
                                {loading ? "Wysyłanie..." : "Zapisuję się →"}
                            </button>
                        </form>
                    )}

                    <p className={css.waitlistNote}>
                        Bez spamu. Tylko informacja o starcie bety.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Waitlist;