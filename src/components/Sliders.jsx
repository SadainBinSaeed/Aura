import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import images from "../assets/images/index.js";
import "swiper/css";

export default function Sliders() {
  return (
    <div className="w-full bg-blue-50 py-10">
     
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start mb-16 px-4 md:px-16 lg:px-24 xl:px-60">
        <div className="md:col-span-6">
          <h1 className="text-[32px] md:text-[38px] lg:text-[43px] leading-11 font-semibold tracking-[-0.09em]" style={{ wordSpacing: "1px" }}>
            Connections That Work <br /> In Every Context
          </h1>
        </div>

        <div className="md:col-span-8 md:col-start-9">
          <p className="m-0 text-start md:text-end text-gray-600">
            Effortless real-world networking, anytime, anywhere. From business
            events to casual meetups, stay connected. No internet needed—just
            instant local discovery. Perfect for professionals, travelers, and
            communities.
          </p>
        </div>
      </div>

      <div className="px-4 md:px-16 lg:px-24 xl:px-60">
        <Swiper
          modules={[Autoplay]}
          spaceBetween={20}
          loop={true}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          breakpoints={{
            320: { slidesPerView: 1 },
            640: { slidesPerView: 1.2 },
            768: { slidesPerView: 1.5 },
            1024: { slidesPerView: 2 },
            1280: { slidesPerView: 2.5 },
          }}
        >
         
          <SwiperSlide className="rounded-lg p-5 md:p-10 shadow-sm bg-white">
            <div className="mb-8">
              <img
                src={images.img1}
                alt="Slide 1"
                className="w-[30%] object-cover rounded-lg"
              />
            </div>
            <h2 className="mb-3 font-bold text-lg">Connect Spontaneously, Share Moments</h2>
            <p className="mb-4 text-gray-600">
              @Aura makes it easy to meet new people around shared interests.
              Whether you're at a concert, café, or community event, discover
              spontaneous social moments that turn into real-life connections.
            </p>
            <h3 className="mb-2 font-semibold">Use Cases</h3>
            <ul className="text-gray-700 space-y-1">
              <li>• Spontaneous meetups</li>
              <li>• Event-based interactions</li>
              <li>• Interest-based communities</li>
            </ul>
          </SwiperSlide>

         
          <SwiperSlide className=" rounded-lg p-5 md:p-10 shadow-sm bg-white">
            <div className="mb-8">
              <img
                src={images.img3}
                alt="Slide 2"
                className="w-[30%] object-cover rounded-lg"
              />
            </div>
            <h2 className="mb-3 font-bold text-lg">Smarter Networking for Professionals</h2>
            <p className="mb-4 text-gray-600">
              Skip the small talk and make meaningful connections at
              conferences, co-working spaces, or client visits. @Aura helps you
              identify and connect with the right people—instantly and efficiently.
            </p>
            <h3 className="mb-2 font-semibold">Use Cases</h3>
            <ul className="text-gray-700 space-y-1">
              <li>• Efficient networking</li>
              <li>• Conference connections</li>
              <li>• Co-working interactions</li>
            </ul>
          </SwiperSlide>

          <SwiperSlide className=" rounded-lg p-5 md:p-10 shadow-sm bg-white">
            <div className="mb-8">
              <img
                src={images.img2}
                alt="Slide 3"
                className="w-[30%]  object-cover rounded-lg"
              />
            </div>
            <h2 className="mb-3 font-bold text-lg">Make Everyday Encounters Easier</h2>
            <p className="mb-4 text-gray-600">
              Whether you’re running errands, commuting, or exploring a new
              place, @Aura connects you with people nearby for real-time
              collaboration, assistance, or conversation.
            </p>
            <h3 className="mb-2 font-semibold">Use Cases</h3>
            <ul className="text-gray-700 space-y-1">
              <li>• Local discovery</li>
              <li>• Errand coordination</li>
              <li>• Travel meetups</li>
            </ul>
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  );
}

