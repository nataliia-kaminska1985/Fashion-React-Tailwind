import Container from "../ui/Container";
import promoImg from "./../../assets/images/promoImg.jpg";

function Promo() {
  return (
    <section className="mt-[56px] mb-[63px]">
      <Container width="max-w-content-1 mx-auto">
        <div className="flex gap-14 rounded-[60px] bg-[#E7E6E6] pl-[120px]">
          <div className="display: block">
            <div className="mb-10 flex flex-col pt-[77px] text-8xl leading-30 font-black">
              <span className="relative inline-block">
                <span className="after: absolute top-[-12px] bg-white content-['']"></span>
                LET’S
              </span>
              EXPLORE
              <span className="before:bg-yellow relative before:absolute before:top-[-12px] before:right-[-160px] before:bottom-0 before:left-[-40px] before:-z-10 before:rotate-[-2deg] before:content-['']">
                UNIQUE
              </span>
              CLOTHES.
            </div>
            <div className="text-[32px] font-normal tracking-tighter text-[#191818]">
              Live for Influential and Innovative fashion!
            </div>
            <div className="mt-8 w-fit rounded-[10px] bg-black px-10 py-[18px] text-3xl font-medium text-white">
              <a href="#">SHOP NOW</a>
            </div>
          </div>
          <div className="pt-17 mix-blend-multiply">
            <img src={promoImg} alt="" />
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Promo;
