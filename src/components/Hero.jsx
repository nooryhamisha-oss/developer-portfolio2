function Hero(){

  return(
    <section className="container">

      <h1 style={styles.title}>
        Welcome To My Portfolio 🚀
      </h1>

      <p>
        Full-Stack Developer in Training | Journalism Student | Digital Creator
      </p>

    </section>
  );
}

const styles = {
  title:{
    fontSize:"60px",
    marginBottom:"20px"
  }
};

export default Hero;