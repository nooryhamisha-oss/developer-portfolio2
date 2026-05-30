import { useState, useEffect } from "react";

function Contact(){

  const [formData, setFormData] = useState({

    name:"",
    email:"",
    message:""

  });

  const [errors, setErrors] = useState({});

  const [success, setSuccess] = useState(false);

  const [emailMessage, setEmailMessage] = useState("");

  // Restore saved data
  useEffect(() => {

    const savedData =
      localStorage.getItem("contactForm");

    if(savedData){

      setFormData(JSON.parse(savedData));

    }

  }, []);

  // Auto Save
  useEffect(() => {

    localStorage.setItem(
      "contactForm",
      JSON.stringify(formData)
    );

  }, [formData]);

  // Debounced Email Validation
  useEffect(() => {

    const timer = setTimeout(() => {

      if(
        formData.email &&
        !formData.email.includes("@")
      ){

        setEmailMessage(
          "Email must contain @"
        );

      }

      else{

        setEmailMessage("");

      }

    }, 400);

    return () => clearTimeout(timer);

  }, [formData.email]);

  const handleChange = (e) => {

    setFormData({

      ...formData,
      [e.target.name]: e.target.value

    });

  };

  const handleSubmit = (e) => {

    e.preventDefault();

    let newErrors = {};

    if(!formData.name){

      newErrors.name =
        "Name is required";

    }

    if(!formData.email){

      newErrors.email =
        "Email is required";

    }

    else if(
      !formData.email.includes("@")
    ){

      newErrors.email =
        "Invalid email format";

    }

    if(!formData.message){

      newErrors.message =
        "Message is required";

    }

    setErrors(newErrors);

    if(
      Object.keys(newErrors).length === 0
    ){

      setSuccess(true);

      localStorage.removeItem(
        "contactForm"
      );

      setFormData({

        name:"",
        email:"",
        message:""

      });

    }

  };

  return(

    <section className="container">

      <h2 style={styles.heading}>
        Contact Form
      </h2>

      <form
        onSubmit={handleSubmit}
        style={styles.form}
      >

        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          style={styles.input}
        />

        {
          errors.name && (
            <p style={styles.error}>
              {errors.name}
            </p>
          )
        }

        <input
          type="text"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          style={styles.input}
        />

        {
          emailMessage && (
            <p style={styles.warning}>
              {emailMessage}
            </p>
          )
        }

        {
          errors.email && (
            <p style={styles.error}>
              {errors.email}
            </p>
          )
        }

        <textarea
          name="message"
          placeholder="Your Message"
          value={formData.message}
          onChange={handleChange}
          style={styles.textarea}
        />

        {
          errors.message && (
            <p style={styles.error}>
              {errors.message}
            </p>
          )
        }

        <button
          type="submit"
          style={styles.btn}
        >
          Send Message
        </button>

      </form>

      {/* Live Preview */}

      <div style={styles.preview}>

        <h3>
          Live Preview 👀
        </h3>

        <p>
          <strong>Name:</strong>
          {formData.name}
        </p>

        <p>
          <strong>Email:</strong>
          {formData.email}
        </p>

        <p>
          <strong>Message:</strong>
          {formData.message}
        </p>

      </div>

      {/* Success Message */}

      {
        success && (

          <div style={styles.success}
          className="success-animation">

            Message Sent Successfully ✅

          </div>

        )
      }

    </section>

  );
}

const styles = {

  heading:{
    fontSize:"40px",
    marginBottom:"30px"
  },form:{
    display:"flex",
    flexDirection:"column",
    gap:"15px"
  },

  input:{
    padding:"15px",
    borderRadius:"10px"
  },

  textarea:{
    padding:"15px",
    borderRadius:"10px",
    minHeight:"150px"
  },

  btn:{
    padding:"15px",
    borderRadius:"10px",
    background:"#38bdf8",
    color:"white"
  },

  error:{
    color:"red"
  },

  warning:{
    color:"orange"
  },

  preview:{
    marginTop:"40px",
    background:"#1e293b",
    padding:"20px",
    borderRadius:"15px"
  },

  success:{
    marginTop:"30px",
    padding:"20px",
    background:"green",
    borderRadius:"10px"
  }

};

export default Contact;