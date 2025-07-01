import React, { useEffect, useRef } from 'react';
import Layout from '../../Layout/Layout';
import Animated from '../Animated';
import './homapage.css';

const HomePage = () => {
  const staticContentRef = useRef(null);

  useEffect(() => {
    setTimeout(() => {
      if (staticContentRef.current) {
        staticContentRef.current.style.opacity = '1';
      }
    }, 1500);
  }, []);

  return (
    <Layout>
      <div className="page-container">
        <div className="animation-wrapper">
          <div className="animation-container">
            <Animated />
          </div>
        </div>
        <div className="static-content" ref={staticContentRef}>
          <section className="content-section">
            <h2>Welcome to My Portfolio</h2>
          </section>
        </div>
      </div>
    </Layout>
  );
};

export default HomePage;