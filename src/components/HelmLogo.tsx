import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface HelmLogoProps {
  width?: number;
  layoutId?: string;
  onClick?: () => void;
  style?: React.CSSProperties;
}

export function HelmLogo({
  width = 120,
  layoutId = 'helm-logo-small',
  onClick,
  style,
}: HelmLogoProps) {
  const height = Math.round(width * (120 / 450));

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

  return (
    <motion.div
      layoutId={layoutId}
      onClick={onClick}
      style={{
        cursor: onClick ? 'pointer' : 'default',
        display: 'inline-block',
        lineHeight: 0,
        ...style,
      }}
      transition={{ type: 'spring', stiffness: 200, damping: 30 }}
    >
      <img
        src={isDark ? '/logos/lockup/helm-lockup-dark.svg' : '/logos/lockup/helm-lockup-light.svg'}
        alt="Helm"
        width={width}
        height={height}
        style={{ display: 'block' }}
      />
    </motion.div>
  );
}
