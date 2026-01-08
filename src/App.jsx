import Card from "./components/card/card.jsx";
import Block from "./components/block/block.jsx";
import "./App.css";

const img1 = "/img_0.png";
const img2 = "/img_2.png";
const img3 = "/img_3.png";
const img4 = "/img_4.png";
const img5 = "/img_e.png";
const img6 = "/img_6.png";
const img7 = "/7.png";
const img8 = "/img_8.png";
const img9 = "/img_6.jpg";
const img10 = "/aaa.jpg";
const img11 = "/aaa.jpg";
const img12 = "/aaa.jpg";
const img13 = "/img.jpg";

function App() {
  return (
    <div className="parent">
      <h2>User Card</h2>
      <div className="cards">
        <Card
          rasm={img1}
          name="Emily Johnson"
          ish="Product Manager"
          soxa="Product Development"
        />
        <Card
          rasm={img2}
          name="Arjun Patel"
          ish="Software Engineer"
          soxa="Technology"
        />
        <Card
          rasm={img3}
          name="Carlos Hernández"
          ish="UI / UX Designer"
          soxa="Design"
        />
        <Card
          rasm={img4}
          name="Amina Idris"
          ish="Marketing Specialist"
          soxa="Marketing"
        />
        <Card
          rasm={img5}
          name="Takumi Sato"
          ish="HR Specialist"
          soxa="Human Resources"
        />
        <Card
          rasm={img6}
          name="Chen Wei"
          ish="Data Analyst"
          soxa="Data Science"
        />
        <Card rasm={img7} name="Emma Dubois" ish="Sales Manager" soxa="Sales" />
        <Card
          rasm={img8}
          name="Igor Sokolov"
          ish="Quality Assurance"
          soxa="Quality Control"
        />
      </div>

      <h2>Info Card</h2>
      <div className="cards">
        <Block
          rasm={img9}
          title="Exploring the Ocean"
          text="Discover the hidden beauty of the deep blue sea."
        />
        <Block
          rasm={img10}
          title="Mountain Adventures"
          text="Experience fresh air and breathtaking mountain views."
        />
        <Block
          rasm={img11}
          title="Forest Journey"
          text="Walk through peaceful forests and enjoy nature."
        />
        <Block
          rasm={img12}
          title="Desert Wonders"
          text="Feel the silence and beauty of endless deserts."
        />
        <Block
          rasm={img13}
          title="City Lights"
          text="Explore modern cities and vibrant night life."
        />
      </div>
    </div>
  );
}

export default App;
