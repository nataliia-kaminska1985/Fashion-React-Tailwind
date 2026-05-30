import hm from "./../../assets/brands/HM.png";
import obey from "./../../assets/brands/Obey.png";
import shopify from "./../../assets/brands/Shopify.png";
import lacoste from "./../../assets/brands/Lacoste.png";
import levis from "./../../assets/brands/Levis.png";
import amazon from "./../../assets/brands/Amazon.png";
import Container from "../ui/Container";

const brands = [
  { src: hm, alt: "HM" },
  { src: obey, alt: "Obey" },
  { src: shopify, alt: "Shopify" },
  { src: lacoste, alt: "Lacoste" },
  { src: levis, alt: "Levis" },
  { src: amazon, alt: "Amazon" },
  // додайте інші сюди
];

const Brands = () => {
  return (
    <section className="bg-yellow mb-[69px]">
      <Container className="max-w-site pt-[62px] pb-14">
        {/* Використовуємо flex та justify-between для рівномірного розподілу */}
        <ul className="flex items-center justify-between px-[171px]">
          {brands.map((brand, index) => (
            <li key={index}>
              <a href="#">
                {/* mix-blend-mode: multiply - прибере білий фон, 
                   якщо він є (працює як "множення" кольорів) 
                */}
                <img
                  src={brand.src}
                  alt={brand.alt}
                  className="h-auto w-auto mix-blend-multiply"
                />
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
};

export default Brands;
