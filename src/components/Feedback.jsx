import { useState } from "react";

function Feedback(){

  const [feedbacks, setFeedbacks] = useState([

    {
      id:1,
      name:"Alex",
      rating:5,
      comment:"Amazing portfolio website!"
    },

    {
      id:2,
      name:"Sarah",
      rating:4,
      comment:"Very clean UI design."
    }

  ]);

  const [name, setName] = useState("");

  const [rating, setRating] = useState("");

  const [comment, setComment] = useState("");

  const addFeedback = (e) => {

    e.preventDefault();

    const newFeedback = {

      id:Date.now(),
      name,
      rating:Number(rating),
      comment

    };

    setFeedbacks([

      ...feedbacks,
      newFeedback

    ]);

    setName("");
    setRating("");
    setComment("");

  };

  return(

    <section className="container">

      <h2 style={styles.heading}>
        Feedback Wall
      </h2>

      {/* Form */}

      <form
        onSubmit={addFeedback}
        style={styles.form}
      >

        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
          style={styles.input}
        />

        <select
          value={rating}
          onChange={(e) =>
            setRating(e.target.value)
          }
          style={styles.input}
        >

          <option value="">
            Select Rating
          </option>

          <option value="1">
            1 Star
          </option>

          <option value="2">
            2 Stars
          </option>

          <option value="3">
            3 Stars
          </option>

          <option value="4">
            4 Stars
          </option>

          <option value="5">
            5 Stars
          </option>

        </select>

        <textarea
          placeholder="Comment"
          value={comment}
          onChange={(e) =>
            setComment(e.target.value)
          }
          style={styles.textarea}
        />

        <button
          type="submit"
          style={styles.btn}
        >
          Add Feedback
        </button>

      </form>

      {/* Empty State */}

      {
        feedbacks.length === 0 ? (

          <p>
            No feedback available.
          </p>

        ) : (

          <div style={styles.grid}>

            {
              feedbacks.map((item) => (

                <div
                  key={item.id}
                  style={styles.card}
                >

                  <h3>
                    {item.name}
                  </h3>

                  <p>

                    {
                      "⭐".repeat(
                        item.rating
                      )
                    }

                  </p>

                  <p>
                    {item.comment}
                  </p>

                  {
                    item.rating === 5 && (

                      <p style={styles.featured}>
                        🌟 Featured Review
                      </p>

                    )
                  }

                </div>

              ))
            }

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
  },

  form:{
    display:"flex",
    flexDirection:"column",
    gap:"15px",
    marginBottom:"40px"
  },

  input:{
    padding:"15px",
    borderRadius:"10px"
  },

  textarea:{
    padding:"15px",
    minHeight:"120px",
    borderRadius:"10px"
  },

  btn:{
    padding:"15px",
    borderRadius:"10px",
    background:"#38bdf8",
    color:"white"
  },

  grid:{
    display:"grid",
    gridTemplateColumns:
      "repeat(auto-fit,minmax(250px,1fr))",
    gap:"20px"
  },

  card:{
    background:"#1e293b",
    padding:"20px",
    borderRadius:"15px"
  },

  featured:{
    marginTop:"10px",
    color:"gold"
  }

};

export default Feedback;