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
      padding: '20px'
    }}>
      <h1 style={{ fontSize: '3.5rem', fontWeight: 'bold', color: '#67e8f9' }}>
        OnceMore AI
      </h1>
      <p style={{ fontSize: '1.5rem', maxWidth: '600px', margin: '20px 0' }}>
        Beginner Content Creation App<br />
        One idea → Script → Real or Cartoon video
      </p>
      <p style={{ color: '#888' }}>
        (Building in progress - more features coming)
      </p>
    </div>
  );
}
