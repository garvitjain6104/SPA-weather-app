const Home = () => {
  return (
    <div className="container home-container">
      <div className="glass-card home-card">
        <h1>Welcome to SkyCast</h1>
        <p>Real-time global weather data at your fingertips.</p>
        <a href="/weather" className="btn-primary">Check Weather</a>
      </div>
    </div>
  );
};

export default Home;