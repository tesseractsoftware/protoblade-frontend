export default function Team() {
  return (
    <section className="landing-info_section" aria-labelledby="team-title">
      <div className="landing-info_heading">
        <span className="landing-info_label">The team</span>
        <h2 id="team-title" className="landing-info_title">
          Who built Protoblade
        </h2>
      </div>
      <div className="landing-team">
        <article className="landing-team_card">
          <div className="landing-team_avatar" aria-hidden="true">
            JO
          </div>
          <div>
            <h3>John Otter</h3>
            <p className="landing-team_role">
              Creator · Director and Principal Engineer,{" "}
              <a
                href="https://www.tesseractsoftware.co.uk"
                target="_blank"
                rel="noopener noreferrer"
              >
                Tesseract Software
              </a>
            </p>
            <p>
              John is an aerodynamicist turned software engineer, who has worked
              in turbomachinery in both academia and industry. You can find his
              publications on{" "}
              <a
                href="https://scholar.google.com/citations?user=lCyCpVYAAAAJ"
                target="_blank"
                rel="noopener noreferrer"
              >
                Google Scholar
              </a>
              .
            </p>
          </div>
        </article>
        <article className="landing-team_card">
          <div className="landing-team_avatar" aria-hidden="true">
            AJ
          </div>
          <div>
            <h3>Azaan Jajja</h3>
            <p className="landing-team_role">Frontend and user interface</p>
            <p>Azaan Jajja (a Computer Science student at Royal Holloway, University of London) developed the frontend and user interface.</p>
          </div>
        </article>
      </div>
    </section>
  );
}
