/* eslint-disable react-refresh/only-export-components -- data module, not hot-reloaded */
// TEMP (holding page): FAQ content for src/components/HoldingFAQ.jsx.
// Also used by src/entry-server.jsx to build the FAQPage structured data.

function ExternalLink({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children ?? href}
    </a>
  );
}

export const faqs = [
  {
    question: "What is Protoblade?",
    answer: (
      <>
        <p>
          Protoblade is an open source platform that brings together existing
          turbomachinery design tools.
        </p>
        <p>
          It is intended for use when creating multiple prototypes (hence{" "}
          <strong>Proto</strong>) of turbomachinery blades (hence{" "}
          <strong>Blade</strong>).
        </p>
        <p>
          As a plethora of high-quality open source meanline tools exist,
          Protoblade does not aim to replace any existing tools. Instead, it
          aims to augment them by reducing practical barriers to use and
          increasing their utility. This is achieved through a web app with a
          single user interface that can drive multiple meanline design tools.
        </p>
      </>
    ),
  },
  {
    question: "Who is Protoblade for?",
    answer: (
      <>
        <p>
          Protoblade is for all turbomachinery designers! But specifically, it
          is aimed at engineers looking to start a turbomachinery design from
          scratch.
        </p>
        <p>
          Existing open source tools require some degree of setup or
          language-specific knowledge. Protoblade's web UI requires no
          programming knowledge and can run on any machine with a web browser.
        </p>
        <p>
          Protoblade aims to be a springboard into more advanced design tools
          and simulation. All designs can be exported to CAD, and
          configurations for meanline tools can be exported, so work started in
          Protoblade can be carried on in other tools.
        </p>
      </>
    ),
  },
  {
    question: "How does Protoblade work?",
    answer: (
      <>
        <p>
          Protoblade consists of a web user interface that allows users to
          design a turbomachine. Once a user is happy with a design, it can be
          submitted to the Protoblade servers, where the meanline calculation is
          run.
        </p>
        <p>
          The results are then relayed to the user in graphical form. For a
          typical meanline design, this would include velocity triangles, endwall geometry,
            blade geometry and fluids properties for each row.
        </p>
        <p>
          If the selected tool supports it, a full 3D CFD solution can be run,
          with the resultant 1D performance displayed to the user. For each
          design, CAD geometries for CFD and FEA analysis can be downloaded.
        </p>
        <p>
          For users working with proprietary designs, Protoblade can be run on
          their own hardware, as it is open source.
        </p>
      </>
    ),
  },
  {
    question: "Can I contribute to the development of Protoblade?",
    answer: (
      <p>
        Yes! You can find the CAD repository at{" "}
        <ExternalLink href="https://github.com/tesseractsoftware/protoblade_cad" />
        , and you can join our Discord server at{" "}
        <ExternalLink href="https://discord.gg/QEgWEDrM5" />.
      </p>
    ),
  },
  {
    question: "Can I run Protoblade locally?",
    answer: (
      <p>
      That will be possible once the tool has launched; currently the process for
          launching is reserved for collaborators only.
      </p>
    ),
  },
  {
    question: "What else can Protoblade do?",
    answer: (
      <>
        <p>
          Protoblade also features a CAD generation tool:{" "}
          <ExternalLink href="https://github.com/tesseractsoftware/protoblade_cad" />{" "}
          . This tool can automatically create CFD ready CAD models from a blade
          definition.
        </p>
        <p>
          It is built into the Protoblade web platform but can also be used
          offline.
        </p>
      </>
    ),
  },
  {
    question: "Which meanline solvers does Protoblade support?",
    answer: (
      <>
        <p>
          Protoblade is currently compatible with turbigen. It is an open
          source, solver-agnostic turbomachinery design and automated
          computational fluid dynamics (CFD) framework, created by James Brind
          at the University of Cambridge's Whittle Laboratory.
        </p>
        <p>
          There are plans to expand this to other meanline tools. If you have
          one that you wish to include, please get in touch.
        </p>
      </>
    ),
  },
  {
    question: "Who built Protoblade?",
    answer: (
      <>
        <p>
          The Protoblade project was created by John Otter, Director and
          Principal Engineer at Tesseract Software. John is an aerodynamicist
          turned software engineer, who has worked in turbomachinery in both
          academia and industry. You can find his publications on{" "}
          <ExternalLink href="https://scholar.google.com/citations?user=lCyCpVYAAAAJ">
            Google Scholar
          </ExternalLink>
          .
        </p>
        <p>Azaan Jajja developed the frontend and user interface.</p>
      </>
    ),
  },
  {
    question: "Do you have a mailing list?",
    answer: (
      <p>
        Yes! You can subscribe at{" "}
        <ExternalLink href="https://buttondown.com/protoblade" /> to get
        updates on new features and releases.
      </p>
    ),
  },
];
