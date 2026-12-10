export default function Section({ data }) {
  return (
    <section>
      <h2>{data.title}</h2>
      <div className="columns">
        {data.items.map((item, i) => (
          <article key={i}>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}