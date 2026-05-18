import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface HelmMarkProps {
  size?: number;
  layoutId?: string;
  onClick?: () => void;
  style?: React.CSSProperties;
}

export function HelmMark({
  size = 280,
  layoutId = 'helm-mark',
  onClick,
  style,
}: HelmMarkProps) {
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
        width: size,
        height: size,
        lineHeight: 0,
        ...style,
      }}
      transition={{ type: 'spring', stiffness: 200, damping: 30 }}
    >
      <img
        src={isDark ? '/logos/mark/helm-mark-dark.svg' : '/logos/mark/helm-mark-light.svg'}
        alt="Helm"
        width={size}
        height={size}
        style={{ display: 'block' }}
      />
    </motion.div>
  );
}
