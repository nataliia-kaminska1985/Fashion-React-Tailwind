import arrowImg from "./../../assets/icons/Arrow.svg";

const Card = ({ title, img }) => {
  return (
    // Використовуємо 'flex-col' для структури всередині картки
    <div className="">
      <img
        src={img}
        alt={title}
        className="w-full rounded-[20px] object-cover"
      />

      {/* Внутрішні відступи (padding) та кольори шрифтів */}
      <div className="flex justify-between pt-6 pb-2">
        <div className="font-medium">
          <h3 className="text-[32px] leading-none text-[#191919]">{title}</h3>
          <p className="text-text-grey text-2xl leading-loose">Explore Now!</p>
        </div>
        <img src={arrowImg} alt="Arrow" />
      </div>
    </div>
  );
};

export default Card;
