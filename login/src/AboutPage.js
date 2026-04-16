import React from 'react';

function AboutPage({ userName, onLogout }) {
  return (
    <div className="about-page">
      <div className="about-card">
        <div className="brand-bar secondary">
          <span className="brand-mark">A</span>
          <span>About React</span>
        </div>

        <h1>Welcome, {userName}!</h1>
        <p className="subtitle">
          You are now on the secure About page. This app demonstrates a clean and friendly login experience built with React.
        </p>

        <section>
          <h2>About the Form</h2>
          <p>
            The login form validates credentials locally and helps users understand how React state and events work together.
            It also gives immediate feedback if the username or password is incorrect.
          </p>
        </section>

        <section>
          <h2>About React</h2>
          <p>
            React lets us build reusable UI components, manage state, and update the screen without full page reloads.
            This page is rendered dynamically after authentication succeeds.
          </p>
        </section>

        <ul className="feature-list">
          <li>Responsive glassmorphism-style design</li>
          <li>Reusable components and clean component state</li>
          <li>Friendly validation and logout flow</li>
        </ul>

        <button className="logout-button" onClick={onLogout}>
          Log Out
        </button>
      </div>
    </div>
  );
}

export default AboutPage;
