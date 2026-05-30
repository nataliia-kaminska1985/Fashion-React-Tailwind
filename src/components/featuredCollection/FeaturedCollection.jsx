import Container from "../ui/Container";
import arrowImg from "./../../assets/icons/Arrow.svg";
import tredingInstagram from "./../../assets/categories/Trending-instagram.jpg";
import sale40 from "./../../assets/categories/Sale-40.jpg";

function FeaturedCollection() {
  return (
    <section className="mb-55 px-[100px]">
      <Container>
        <h2 className="mb-[118px] text-5xl font-black">Young’s Favourite</h2>
        <div className="flex gap-12">
          <div>
            <img
              className="mb-7 rounded-[20px]"
              src={tredingInstagram}
              alt=""
            />
            <div className="flex justify-between">
              <div>
                <h3 className="text-[32px] font-medium">
                  Trending on instagram
                </h3>
                <p className="text-text-grey text-2xl font-medium">
                  Explore Now!
                </p>
              </div>
              <img src={arrowImg} alt="" />
            </div>
            <div></div>
          </div>
          <div>
            <img className="mb-7 rounded-[20px]" src={sale40} alt="" />
            <div className="flex justify-between">
              <div>
                <h3 className="text-[32px] font-medium">All Under $40</h3>
                <p className="text-text-grey text-2xl font-medium">
                  Explore Now!
                </p>
              </div>
              <img src={arrowImg} alt="" />
            </div>
            <div></div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default FeaturedCollection;
