import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  useEffect(() => {
    // Animation for the layout
    const layout = document.getElementById('home');
    layout.style.animation = 'fadeInScale 1s ease-out forwards';

    // Animation for the buttons
    const buttons = document.querySelectorAll('.button');
    buttons.forEach((button, index) => {
      button.style.animation = `scaleIn 0.6s ease-out ${index * 0.2}s forwards`;
    });
  }, []);

  return (
    <div
      id="home"
      style={{
        backgroundColor: 'rgba(255, 255, 255, 0.7)', // Increased transparency (0.7 opacity)
        padding: '40px',
        borderRadius: '20px',
        maxWidth: '900px',
        margin: '40px auto',
        textAlign: 'center',
        boxShadow: '0 8px 20px rgba(0, 0, 0, 0.1)',
      }}
    >
      <h1
        style={{
          fontSize: '40px',
          fontWeight: '700',
          color: '#1f3a93',
          marginBottom: '10px',
          textShadow: '1px 1px 3px rgba(0,0,0,0.2)',
        }}
      >
        WELCOME TO BVRIT AUDITORIUM BOOKING SYSTEM
      </h1>

      <p
        style={{
          fontSize: '18px',
          color: '#444',
          maxWidth: '700px',
          margin: '10px auto 30px',
          lineHeight: '1.6',
        }}
      >
        A platform where clubs can easily book the auditorium for events,
        functions, and conferences — now smarter, faster, and paperless.
      </p>

      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: '20px',
          marginTop: '20px',
        }}
      >
        {[
          { label: 'Club Login', to: '/club-login' },
          { label: 'Club Signup', to: '/club-signup' },
          { label: 'Admin Login', to: '/admin-login' },
        ].map(({ label, to }) => (
          <Link
            key={label}
            to={to}
            className="button"
            style={{
              backgroundColor: '#3b82f6', // Blue color
              color: 'white',
              padding: '14px 32px',
              borderRadius: '10px',
              fontWeight: '600',
              fontSize: '16px',
              textDecoration: 'none',
              boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
              transition: 'all 0.3s ease-in-out',
            }}
            onMouseEnter={(e) => (e.target.style.transform = 'scale(1.05)')}
            onMouseLeave={(e) => (e.target.style.transform = 'scale(1)')}
          >
            {label}
          </Link>
        ))}
      </div>

      {/* Add keyframes for the animations */}
      <style>
        {`
          @keyframes scaleIn {
            0% {
              transform: scale(0.5);
              opacity: 0;
            }
            100% {
              transform: scale(1);
              opacity: 1;
            }
          }

          @keyframes fadeInScale {
            0% {
              transform: scale(0.8);
              opacity: 0;
            }
            100% {
              transform: scale(1);
              opacity: 1;
            }
          }
        `}
      </style>
    </div>
  );
};

export default Home;
