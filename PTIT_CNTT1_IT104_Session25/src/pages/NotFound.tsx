function NotFound() {
  return (
    <div
      style={{
        height: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
        backgroundColor: '#f8f9fa',
        fontFamily: 'sans-serif',
        textAlign: 'center',
      }}
    >
      <h1 style={{ fontSize: '4rem', margin: 0 }}>404</h1>
      <h3 style={{ fontSize: '1.5rem', marginTop: '1rem' }}>Not Found</h3>
    </div>
  );
}

export default NotFound;
