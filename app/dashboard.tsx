export default function Dashboard() {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(to bottom, #0a0a0a, #1a1f2e)',
      color: 'white',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      padding: '40px 20px'
    }}>
      <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#67e8f9', marginBottom: '20px' }}>
        OnceMore AI
      </h1>
      <p style={{ fontSize: '1.2rem', maxWidth: '500px' }}>
        Dashboard coming soon...<br />
        Real Person Mode or Cartoon Mode will be here.
      </p>
    </div>
  );
}
