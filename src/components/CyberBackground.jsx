function CyberBackground({ children }) {
  return (
    <div className="scanlines min-h-screen bg-cp-bg relative">
      <div className="fixed inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse at center, transparent 0%, rgba(0,0,0,0.4) 100%)',
        zIndex: 9998
      }}></div>
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}

export default CyberBackground;