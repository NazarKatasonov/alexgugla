import alexGSxsw from "../img/alex_g_sxsw.jpg";

export default function Who() {
  return (
    <section className="page">
      <h2 className="page-title">Who is Alex G?</h2>
      <div className="columns">
        <article className="card">
          <h3>Alex... G?</h3>
          <p>Alex G is the pseudo name of Alexander Giannascoli, an American singer, songwriter, multi-instrumentalist and producer. He is one of the most popular indie artists, he is very recognizable among the youth. His songs mix indie rock, bedroom pop, folk, alt-country and experimental sounds, and one album can move from a quiet, melancholic acoustic song to a track full of distorted vocals and noise.</p>
        </article>
        <article className="card">
          <h3>Why do people like him?</h3>
          <p>What created a massive fanbase is a very personal way of writing. His songs carry very deep meaning, and that is the thing most fans like - his weird chords, with unusual vocals, and a deep meaning. He began releasing music at the age of seventeen, putting his home recordings on Bandcamp without a label or a manager.</p>
        </article>
        <article className="card">
          <h3>How did he become famous?</h3>
          <p>His first albums spread slowly through regular talks with neighbors and friends, music forums and social media, and they built a loyal audience long before he played big festivals. He became an example for tons of young people, that a guitar, laptop, microphone and patience could lead you to the top of musical culture.
</p>
        </article>
      </div>
      <div className="media-strip">
        <figure className="media-tile portrait">
          <img src={alexGSxsw} alt="Alex G performing at SXSW 2015" />
          <figcaption>Alex G performing (2015)</figcaption>
        </figure>
      </div>
    </section>
  );
}