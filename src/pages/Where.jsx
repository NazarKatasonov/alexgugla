import raceCover from "../img/race.jpg";
import rulesCover from "../img/rules.jpg";

export default function Where() {
  return (
    <section className="page">
      <h2 className="page-title">Where is Alex G from? (And some information about him).</h2>
      <div className="columns">
        <article className="card">
         
          <p>Alex G was born on February 3, 1993, in Havertown, Pennsylvania. He still lives in the Philadelphia area. In a 2025 interview with November magazine, he said that Havertown is only about thirty minutes from the city's universities, Temple and Drexel, which made it easy for him and his friends to go to shows. </p>
        </article>
        <article className="card">
       
          <p>Music was part of his family life from the beginning. His siblings were into music, and his mother often played good records at home. His older brother played saxophone in a school jazz band, and Alex wanted to join it too, so he took drum lessons. He did not make it into the band, but he says the lessons gave him discipline, and drums are still his favorite part of making a record. His sister Rachel, who is eight years older, helped him with his taste in music. She later became the painter of his album covers.
</p>
        </article>
        <article className="card">
          
          <p>The most important moment of his childhood came when he was thirteen. His parents bought a Mac with GarageBand, and he discovered that he could record, layer sounds and even change his own voice in one program. He started making songs and burning them onto CDs to give to people. He has said that this was the biggest change of his life, because recording was more rewarding than anything else he did at the time. In high school he would go to class, work until evening, come home and record songs all night.
</p>
        </article>
      </div>
      <div className="media-strip">
        <figure className="media-tile">
          <img src={raceCover} alt="Race album cover by Alex G" />
          <figcaption>Race (2010)</figcaption>
        </figure>
        <figure className="media-tile">
          <img src={rulesCover} alt="Rules album cover by Alex G" />
          <figcaption>Rules (2012)</figcaption>
        </figure>
      </div>
    </section>
  );
}