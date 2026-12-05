
import { useState } from "react";
import AboutImage from "../assets/aboutimage.png";

function AboutSection() {
    const [showMore, setShowMore] = useState(false);

    return (
        <section className="about" id="about">
            <div className="abt">
                <h2>About Mana-polam</h2>
                <img src={AboutImage} alt="About Mana-polam" />
            </div>

            <div className="abt1">
                <h3>Freshness straight from our farm</h3>

                <p>
                    We believe in providing fresh and quality fruits
                    and vegetables directly to our customers.
                </p>

                {showMore && (
                    <div className="about-more">
                        <p>
                            Mana-polam connects customers with fresh
                            farm produce. Our goal is to make shopping
                            for fruits, vegetables, and leafy greens
                            simple and convenient.
                        </p>

                        <p>
                            We want to make fresh produce easily
                            accessible while supporting farmers and
                            encouraging healthy food choices.
                        </p>
                    </div>
                )}

                <button onClick={() => setShowMore(!showMore)}>
                    {showMore ? "Show Less ↑" : "Learn More →"}
                </button>
            </div>
        </section>
    );
}

export default AboutSection;
