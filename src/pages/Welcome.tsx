import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSnapshot } from 'valtio';
import { motion } from 'framer-motion';
import { sessionState } from '../store';
import { authState } from '../lib/auth';
import { HelmMark } from '../components/HelmMark';

export default function Welcome() {
  const navigate = useNavigate();
  useSnapshot(sessionState);
  const auth = useSnapshot(authState);
  const target = auth.token && auth.user ? '/dashboard' : '/login';
  const label  = auth.token && auth.user ? 'Enter dashboard' : 'Sign in';

  const [isDark, setIsDark] = useState(
    document.documentElement.getAttribute('data-theme') !== 'light'
  );
  useEffect(() => {
    const obs = new MutationObserver(() => {
      setIsDark(document.documentElement.getAttribute('data-theme') !== 'light');
    });
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => obs.disconnect();
  }, []);

  const handleCta = () => {
    sessionState.hasEnteredApp = true;
    navigate(target);
  };

  return (
    <motion.div
      className="welcome-root"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <div className="welcome-center">
        <HelmMark size={140} layoutId="helm-mark" />

        <motion.img
          src={isDark ? '/logos/lockup/helm-lockup-dark.svg' : '/logos/lockup/helm-lockup-light.svg'}
          alt="HELM"
          initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ delay: 0.3, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{
            height: 80,
            display: 'block',
            margin: '0 auto 24px',
          }}
        />

        <motion.p
          className="welcome-tagline"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          Intelligent Project Tracking
        </motion.p>

        <motion.button
          className="welcome-cta"
          onClick={handleCta}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span>{label}</span>
          <span className="arrow" aria-hidden="true">→</span>
        </motion.button>
      </div>
    </motion.div>
  );
}
