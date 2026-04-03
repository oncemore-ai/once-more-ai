export default function Home() {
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
      <h1 style={{ fontSize: '3rem', fontWeight: 'bold', color: '#67e8f9', marginBottom: '20px' }}>
        OnceMore AI
      </h1>
      <p style={{ fontSize: '1.4rem', maxWidth: '600px', marginBottom: '30px' }}>
        Beginner Content Creation App<br />
        One idea → Script → Real or Cartoon video
      </p>
      <p style={{ color: '#888', fontSize: '1rem' }}>
        (Building in progress — more features coming after exams)
      </p>
    </div>
  );
}
