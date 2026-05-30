import Card from "../card/Card";
import card1 from "./../../assets/categories/Hoodi-Sweetshirt.jpg";
import card2 from "./../../assets/categories/Coats-Parkas.jpg";
import card3 from "./../../assets/categories/Tees-T-Shirt.jpg";
// import { Container } from "postcss";
import Container from "../ui/Container";

const Arrivals = () => {
  return (
    <section className="">
      <Container className="max-w-content-3 mb-[190px]">
        <div className="ml-[104px] block">
          <div className="mb-[101px] text-5xl leading-none font-black tracking-[0.06em] tracking-tighter text-black">
            <h2>NEW ARRIVALS</h2>
          </div>
          <div className="flex flex-wrap gap-26">
            <Card title="Hoodies & Sweetshirt" img={card1} />
            <Card title="Coats & Parkas" img={card2} />
            <Card title="Tees & T-Shirt" img={card3} />
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Arrivals;
