import NavigationBar from "./components/NavigationBar";
import "./styles/AboutUs.css";

export default function AboutUs() {
  return (
    <main>
      <NavigationBar />
      <div className="aboutus_section">
        <div className="aboutus_first">
          <img
            src="white_logo_cropped.png"
            alt="logo"
            className="aboutus_img"
          />
          <h2>
            Turn your blade idea into a design with real calculated values
          </h2>
        </div>
        <div className="aboutus_white">
          <h3>Who are we?</h3>
          <p>
            Protoblade is a software built to create blade designs. We have
            provided a way to communicate with the turbigen solver in a more
            robust and quicker way. Protoblade uses the turbigen solver to
            compute values against the design so that you can tweak and build
            the best design that you require.
          </p>
        </div>
        <div className="aboutus_colour">
          <h3>How it works?</h3>
          <p>
            You create a design. Autosave is enabled so It you haven't finished,
            you can return right back to your design and continue. Once, your
            design is complete, submit it. You can view the job status whilst we
            do all the hard calculations and prepare the results for you. Once
            completed, you can review the results and review
          </p>
        </div>
        <div className="aboutus_white">
          <h3>Another section</h3>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores
            alias voluptates laborum, repellat repudiandae magnam amet dolorum
            similique, doloribus maxime ipsam mollitia quod culpa dolor
            recusandae rerum ipsa facilis eveniet! Earum, illo sequi
            perspiciatis totam nemo corporis corrupti, ullam nam autem fuga
            reprehenderit dolorum possimus ratione tempora commodi repellat
          </p>
        </div>
      </div>
    </main>
  );
}
