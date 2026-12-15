import React from 'react';
import { AtplSplitComparison } from './AtplSplitComparison';

export const Archie3DRobotSection = () => {
  return (
    <section
      id="software-comparison"
      style={{
        position: 'relative',
        backgroundColor: '#f8fafc',
        backgroundImage: 'linear-gradient(180deg, #f3f7fc 0%, #ffffff 100%)',
        color: '#0f172a',
        padding: 'clamp(1rem, 1.5vw, 1.35rem) 0',
        overflow: 'hidden',
        borderTop: '1px solid #dbe7f4',
        borderBottom: '1px solid #dbe7f4'
      }}
    >
      {/* Background Architectural Grid Pattern in Subtle Blue */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'radial-gradient(rgba(0, 113, 186, 0.1) 1.2px, transparent 1.2px)',
          backgroundSize: '28px 28px',
          opacity: 0.7,
          pointerEvents: 'none'
        }}
      />

      <div
        className="container"
        style={{
          maxWidth: '1320px',
          margin: '0 auto',
          padding: '0 clamp(1rem, 3vw, 2.5rem)',
          position: 'relative',
          zIndex: 10
        }}
      >
        <div style={{ maxWidth: '1180px', margin: '0 auto', display: 'flex', flexDirection: 'column' }}>
          <AtplSplitComparison />
        </div>
      </div>
    </section>
  );
};

export default Archie3DRobotSection;
