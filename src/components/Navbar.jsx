function Navbar({ theme, setTheme }) {

  const changeTheme = () => {

    if(theme === "dark"){
      setTheme("light");
    }

    else if(theme === "light"){
      setTheme("ocean");
    }

    else{
      setTheme("dark");
    }
  };

  return (
    <nav className="container" style={styles.nav}>

      <h2>Developer Portfolio</h2>

      <button onClick={changeTheme} style={styles.btn}>
        Change Theme
      </button>

    </nav>
  );
}

const styles = {
  nav:{
    display:"flex",
    justifyContent:"space-between",
    alignItems:"center",
    padding:"20px 0"
  },

  btn:{
    padding:"10px 20px",
    borderRadius:"8px"
  }
};

export default Navbar;