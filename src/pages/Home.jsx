import { useState } from "react";
import Modal from "../components/Modal";
import Forever from "../vid/Forever.mp4";
import alexGLive from "../img/alex_g_live.jpg";
export default function Home() {
const [videoOpen, setVideoOpen] = useState(false);

  return (
    <>
      <section className="page">
        <h2 className="page-title">Alex G!</h2>
        <div className="columns">
          <article className="card">
            <h3>Why Alex G?</h3>
            <p>I chose Alex G because I love his music, his tracks are so incredibely good that I can't listen to anyone else. Listening to other artists after Alex G feels like eating an orange after a very sweet Candy.</p>
          </article>
          <article className="card">
            <h3>Video</h3>
            <p>Here you can see the video, of me playing Forever by Alex G.</p>
            <button className="btn" onClick={() => setVideoOpen(true)}>
              Watch video
            </button>
          </article>
          <article className="card">
            <figure className="card-photo">
              <img src={alexGLive} alt="Alex G performing live" />
              <figcaption>Alex G performing live (2018)</figcaption>
            </figure>
          </article>
        </div>
      </section>

      <Modal
        open={videoOpen}
        onClose={() => setVideoOpen(false)}
        title="Forever (Trick Album)"
        wide
      >
        <div className="video">
         
           <video src={Forever} controls width="100%" />

         
        </div>
      </Modal>
    </>
  );
}