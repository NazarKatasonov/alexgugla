import dsuCover from "../img/dsu.jpg";
import tvGlowCover from "../img/i_saw_the_tv_glow.jpg";
import headlightsCover from "../img/headlights.jpg";

export default function Facts() {
  return (
    <section className="page">
      <h2 className="page-title">Interesting facts</h2>
      <div className="columns">
        <article className="card">
        
          <p>There are several interesting facts about Alex Giannascoli. From 2017 to 2020 he used the name (Sandy) Alex G, because of a legal conflict with another artist who used the name Alex G, and then he returned to the old version. His album covers are all painted by his sister Rachel, and she even suggested the title of DSU, which he turned into Dream State University because he thought it was funny. For his latest studio album, released in 2025, he first wanted the title Afterlife, but after seeing the painting Rachel sent him, a kid holding a sword, the name felt too obvious, so he changed it to Headlights.
</p>
        </article>
        <article className="card">
        
          <p>He has a very practical approach to recording. With the guitar he usually plugs straight into the computer instead of using an amp, because it is quick and clean and lets him reach the idea right away. With drums, on the other hand, he records many takes and likes to try different snare drums. He also says he owns only two guitars. When he writes, he says the best songs come quickly, when he picks up a guitar between other things and a melody and chord progression suddenly fall into place. He prefers to test his mixes in the car, especially while driving at night.
</p>
        </article>
        <article className="card">
         
          <p>He has also worked outside his own albums. In 2016, Frank Ocean asked him to contribute to the albums Endless and Blonde, which introduced his name to a much wider audience. He has also composed the scores for three films by the director Jane Schoenbrun, We're All Going to the World's Fair, I Saw the TV Glow and Teenage Sex And Death At Camp Miasma, and he co-wrote and produced about half of Halsey's album The Great Impersonator. On stage he plays with a band, and he says that performing feels completely different from recording. Writing is a private ritual for him, while a concert is more like throwing a party.
</p>
        </article>
      </div>
      <div className="media-strip">
        <figure className="media-tile">
          <img src={dsuCover} alt="DSU album cover painted by Rachel Giannascoli" />
          <figcaption>DSU (2014)</figcaption>
        </figure>
        <figure className="media-tile">
          <img src={tvGlowCover} alt="I Saw the TV Glow film score cover by Alex G" />
          <figcaption>I Saw the TV Glow (2024)</figcaption>
        </figure>
        <figure className="media-tile">
          <img src={headlightsCover} alt="Headlights album cover painted by Rachel Giannascoli" />
          <figcaption>Headlights (2025)</figcaption>
        </figure>
      </div>
    </section>
  );
}