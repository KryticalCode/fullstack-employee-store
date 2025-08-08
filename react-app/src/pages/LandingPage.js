// Component that handles the content for the main landing page of the application
import React from 'react';

const LandingPage = () => {
    return (
        <main>
            <section className = "landing-banner">
                <h1>
                    Welcome to the SOIL!
                </h1>
                <p>
                    Your destination for premium organic foods and nutritional advice.
                </p>
            </section>

            <section className = "content">
                <article>
                    <h2>About SOIL</h2>
                    <p>
                        SOIL is a long-term organic food grocer with several store locations around Melbourne.
                        We pride ourselves with providing premium organic fresh food to the community. In addition to
                        being food grocers, we also offer face-to-face seminars on diet, nutrution, and small-scale organic 
                        farming.
                    </p>
                    <p>
                        In other words, we are more than just an online shop
                    </p>
                </article>
            </section>
          </main>
    )
}

export default LandingPage