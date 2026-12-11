import trickCover from "../img/trick.jpg";
import nintendo64Cover from "../img/nintendo_64.jpg";
import rightCover from "../img/unreleased_right.jpg";

export default function Songs() {
  return (
    <section className="page">
      <h2 className="page-title">Discography</h2>
      <div className="songs-note">
  <p className="songs-note-text">
    Alex G has written hundreds of songs, and almost every fan has a different preference. My top five are: Written in Blood, Right, Nintendo 64, Animals and Forever. These songs are very beautiful and melodic. I really love them.
  </p>
</div>
      <div className="songs-grid">
        <article className="card">
          <h3>Written in Blood</h3>
          <p>Written in Blood is one of his best-known unreleased songs. Fans found it on old Myspace pages and Tumblr posts from the years when he was making music in high school and college with his band The Skin Cells. I love it for its melancholic melody and very beautiful lyrics that mix different emotions together.</p>
          <figure className="album-cover">
            <img src={nintendo64Cover} alt="Written in Blood — unreleased Alex G cover art" />
            <figcaption>Written in Blood (Unreleased / alexgoffline)</figcaption>
          </figure>
        </article>
        <article className="card">
          <h3>Right</h3>
          <p>Right is another song on my list because of its beautiful guitar melody, sorrowful lyrics and perfect vocals. Words can’t even describe what I feel while I listen to it. Honestly it’s the same as with any other Alex G song. This song was recorded in 2013, but it was publicly posted in October 2026.
</p>
          <figure className="album-cover">
            <img src={rightCover} alt="Right — unreleased Alex G cover art" />
            <figcaption>Right (2013 Unreleased)</figcaption>
          </figure>
        </article>
        <article className="card">
          <h3>Nintendo 64</h3>
          <p>Nintendo 64 is also an unreleased song from his early years, and it is often named as one of the most popular songs of this kind among fans. The fact that it was never officially released is part of its charm. People shared it, searched for it and kept it alive only because they loved it, which shows how much of Alex G's audience was built by fans themselves. This song, like any of his, carries its own story, which makes it even better.
</p>
          <figure className="album-cover">
            <img src={nintendo64Cover} alt="Nintendo 64 — alexgoffline cover art" />
            <figcaption>Nintendo 64 (Unreleased / alexgoffline)</figcaption>
          </figure>
        </article>
         <article className="card">
          <h3>Animals</h3>
          <p>Animals comes from Trick, the album that Alex G first released on Bandcamp in 2012. Like many songs from this period, it was made at home with simple equipment, and its rough, handmade sound is a big part of its charm. This song has pretty “mature” lyrics, definitely not for kids, also, the song makes us wonder, is Alex G a creep? Or did we simply not understand the song? It is a very interesting song, but the vibe that it is carrying makes me feel euphoric.</p>
          <figure className="album-cover">
            <img src={trickCover} alt="Trick album cover by Alex G" />
            <figcaption>Trick (2012)</figcaption>
          </figure>
        </article>
         <article className="card">
          <h3>Forever</h3>
          <p>Forever comes from Trick, analogical to “Animals”. It has a cheerful sound, but the lyrics carry a quiet sadness, and that contrast is typical for Alex G. The song is short, simple and easy to remember, and Paste magazine even ranked it first on its list of his ten best songs. It is very melodic, relaxing and the lyrics keep a cliffhanger to think about.</p>
          <figure className="album-cover">
            <img src={trickCover} alt="Trick album cover by Alex G" />
            <figcaption>Trick (2012)</figcaption>
          </figure>
        </article>
      </div>
      
    </section>
  );
}