import saleData from "./../../assets/images/SaleData.png";
import Container from "../ui/Container";

function SaleData() {
  return (
    <section className="">
      <Container className="max-w-site">
        <div className="justify-betwen mb-[190px] flex bg-[linear-gradient(90deg,#E0C340_0%,#DFC23E_4%,#E1C441_7%,#E3C743_10%,#E9CA48_43%)]">
          <img className="h-auto max-w-full" src={saleData} alt="" />
          <div className="flex flex-col pt-32 pl-[66px] text-black">
            <span className="text-[112px] font-black">
              <span className="">PAYDAY</span>
              <br />
              <span>SALE NOW</span>
            </span>
            <div className="mb-10 text-4xl leading-[1.5] font-medium tracking-[-0,02em]">
              Spend minimal $100 get 30% off <br />
              voucher code for your next purchase
            </div>
            <span className="text-4xl font-black">1 June - 10 June 2021</span>
            <span className="mb-13 text-4xl font-normal">
              *Terms & Conditions apply
            </span>
            <button className="self-start rounded-lg bg-black px-13 pt-[26px] pb-[38px] text-2xl font-medium text-white">
              SHOP NOW
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default SaleData;
