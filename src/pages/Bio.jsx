import dsuCover from "../img/dsu.jpg";
import raceCover from "../img/race.jpg";
import houseOfSugarCover from "../img/house_of_sugar.jpg";
import godSaveCover from "../img/god_save_the_animals.jpg";

export default function Bio() {
  return (
    <section className="page">
      <h2 className="page-title">Biography</h2>
      <div className="columns">
        <article className="card">
        
          <p>The big step forward was DSU in 2014, released by the small label Orchid Tapes, which was run from an apartment by a man named Warren. The album spread quickly in online indie communities, and it led to a deal with Domino Recording Company. Alex has said that moving from DIY to Domino did not change his creative process, because the label never gave him rules about the music. The biggest difference was the advance, which let him leave school and his other jobs. Domino did ask that the next album be professionally mixed, so he started working with the mixer Jake Portrait, who has mixed his records since Beach Music in 2015.
</p>
          <figure className="album-cover">
            <img src={dsuCover} alt="DSU album cover" />
            <figcaption>DSU (2014)</figcaption>
          </figure>
        </article>
        <article className="card">
       
          <p>Alex G's career began in his bedroom. His first album, Race, came out in 2010, and he continued to release records on Bandcamp, including Trick and Winner. These albums were recorded alone with simple equipment, and the rough sound was part of their charm. Listeners felt that they were hearing private diary entries that had accidentally been left on the internet. By the early 2010s, music blogs and college radio had helped him gain a small but passionate fan base.</p>
          <figure className="album-cover">
            <img src={raceCover} alt="Race album cover" />
            <figcaption>Race (2010)</figcaption>
          </figure>
        </article>
        <article className="card">
         
          <p>In 2016 his work with Frank Ocean brought him new attention, and in 2017 he released Rocket, an album that mixes folk, alt-country, noise and indie rock. It was widely praised for taking risks and is often seen as a major turning point in his career. House of Sugar followed in 2019, a darker and more detailed record that he made mostly in his own apartment, borrowing instruments and recording wherever he could. Together these albums showed that he could grow without losing his handmade style.</p>
          <figure className="album-cover">
            <img src={houseOfSugarCover} alt="House of Sugar album cover" />
            <figcaption>House of Sugar (2019)</figcaption>
          </figure>
        </article>
      </div>
      <div className="columns">
        <article className="card">
        
          <p>With God Save the Animals in 2022, he started recording in professional studios for the first time. He realized that his sound could be upgraded and become something you might hear on the radio, and he became interested in that world. His tenth album, Headlights, came out on July 18, 2025, and it was his first release for the major label RCA, which he signed with in 2024. The album was recorded about ninety percent in studios, many of them near his home, and he worked with the engineer Eric Bogacz on the drum sounds. Even so, he still plays and records most of the parts himself. On a few songs his band played, and his partner Molly wrote string arrangements.
</p>
          <figure className="album-cover">
            <img src={godSaveCover} alt="God Save the Animals album cover" />
            <figcaption>God Save the Animals (2022)</figcaption>
          </figure>
        </article>
      </div>
    </section>
    
  );
}