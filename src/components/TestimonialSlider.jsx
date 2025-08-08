import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";



const testimonials = [
  {
    name: "Meredith",
    location: "From Sydney, Australia",
    img : "./src/assets/images/ziaul.svg",
    content:
      "At large festivals, it's easy to lose track of people. If @AURA could help spontaneously find like-minded individuals nearby, it could be really practical – provided it works seamlessly and without requiring constant phone checks.",
  },
  {
    name: "Tina",
    location: "From Sydney, Australia",
    img : "./src/assets/images/doma.svg",
    content:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text Lorem Ipsum is simply dummy text of the printing and typesetting industry phone checks. ",
  },
  {
    name: "Zualika Zoen 🇺🇸",
    location: "From Sydney, Australia",
    img : "./src/assets/images/meredith.svg",
    content:
      "At large festivals, it's easy to lose track of people. If @AURA could help spontaneously find like-minded individuals nearby, it could be really practical – provided it works seamlessly and without requiring constant phone checks.",
  },
  {
    name: "Doma",
    location: "From Sydney, Australia",
    img : "./src/assets/images/ziaul.svg",
    content:
      "At conferences,it's often difficult to meet the right contacts at the right time. If a tool like @AURA could actually help identify people with similar interests,networking might become much more effective–without having to sift",
  },
];

const TestimonialSlider = () => {
  return (
    <div className="bg-gradient-to-b from-gray-900 to-blue-900 text-white py-16 px-4">
      <div >
        <div className="text-center">
        <h2 className="text-sm text-gray-200">Testimonials</h2>
        <h3 className="text-3xl font-bold mb-2">What Our Client Say’s</h3>
        <p className="text-gray-200 mb-10">
          Lorem ipsum is simply dummy text of the printing and typesetting
          industry.
        </p>
</div>
        <Swiper
          modules={[Pagination]}
          pagination={{ clickable: true }}
          spaceBetween={30}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {testimonials.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="bg-white text-gray-800 p-6 rounded-lg shadow-md py-10  h-auto">
                <div className="flex justify-start items-center gap-5">
                <img src={item.img}/>
                <div>
                <h4 className="font-bold text-lg">{item.name}</h4>
                <p className="text-sm text-gray-500 mb-3">{item.location}</p>
                </div>
                </div>
                <p className="text-sm text-[18px]">{item.content}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};
export default TestimonialSlider;
