// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { FaQuoteLeft } from "react-icons/fa";

export default function Slider() {
  const reviews = [
    {
      id: 1,
      name: "Michael Rodriguez",
      email: "michael.rodriguez@gmail.com",
      description:
        "SCHEDULE SOLUTIONS has been an incredible partner for our business growth. Their lead generation team consistently delivers high-quality prospects that have improved our conversion rates. Communication is smooth, updates are frequent, and their professionalism stands out. Highly recommended for anyone looking to scale efficiently and effectively.",
      picture: "https://randomuser.me/api/portraits/men/32.webp",
    },
    {
      id: 2,
      name: "Sophia Turner",
      email: "sophiaturner@yahoo.com",
      description:
        "We’ve been using SCHEDULE SOLUTIONS for digital marketing and virtual assistance, and the results have been amazing. Their team is dedicated, proactive, and understands our goals perfectly. They not only improved our online reach but also helped us stay organized and save valuable time. Excellent experience overall!",
      picture: "https://randomuser.me/api/portraits/women/45.jpg",
    },
    {
      id: 3,
      name: "David Chen",
      email: "davidchen53@gmail.com",
      description:
        "Partnering with SCHEDULE SOLUTIONS completely transformed how we handle our back-office operations. Their BPO services are efficient, reliable, and customized to our business needs. The team always goes above and beyond to ensure everything runs smoothly. It’s a partnership we truly value and plan to continue long term.",
      picture: "https://randomuser.me/api/portraits/men/68.jpg",
    },
    {
      id: 4,
      name: "Emma Williams",
      email: "emmawilliams1125@gmail.com",
      description:
        "I’m genuinely impressed with SCHEDULE SOLUTIONS. From telemarketing to client support, every interaction has been handled with care and precision. They’ve helped us connect with new prospects while maintaining an excellent customer experience. Their professionalism and commitment to results are second to none.",
      picture: "https://randomuser.me/api/portraits/women/60.jpg",
    },
  ];

  return (
    <>
      <Swiper
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper"
      >
        {reviews.map((review) => (
          <SwiperSlide>
            <div className=" rounded-xl p-6 md:p-8 space-y-12">
              <FaQuoteLeft className="text-BlueDark text-5xl mb-4" />
              <p className="text-gray-600 text-lg leading-relaxed">
                {review.description}
              </p>

              <div className="border-t border-gray-200 mt-6 pt-4 flex items-center gap-3">
                <img
                  src={review.picture}
                  alt="SCHEDULE SOLUTIONS Customer"
                  className="w-10 h-10 rounded-full"
                  loading="lazy"
                  decoding="async"
                />
                <div className="">
                  <p className="font-semibold text-gray-900">{review.name}</p>
                  <p className="text-gray-500 text-sm ">{review.email}</p>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  );
}
