import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { Container } from "reactstrap";
import {
  FaStar,
  FaQuoteLeft,
  FaCheckCircle,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

const testimonials = [
  {
    text: "Incredible service from start to finish. I hired them to fix a leaky faucet and ended up booking them again to install shelving in my laundry room. Super responsive, on time, and left the space spotless. Highly recommend!",
    author: "Julia M.",
    location: "East York, Toronto",
    service: "Shelf Mounting & Repairs",
  },
  {
    text: "Had a few odd jobs piling up around the condo—curtain rods, caulking the tub, and fixing a squeaky door. The handyman was professional, fast, and friendly. Will definitely use this service again.",
    author: "Derrick P.",
    location: "Liberty Village, Toronto",
    service: "Door & Condo Maintenance",
  },
  {
    text: "I needed someone to assemble furniture and mount a large TV safely with hidden wires. They fit me in within 48 hours and did a phenomenal job. Great value and very trustworthy.",
    author: "Sonia R.",
    location: "North York, Toronto",
    service: "TV Wall Mounting",
  },
  {
    text: "We had drywall damage in the hallway and a broken cabinet door in the kitchen. Everything was repaired within a few hours, and it looks like new. Very impressed with the attention to detail.",
    author: "Mohammed A.",
    location: "Scarborough, Toronto",
    service: "Paint & Cabinet Repair",
  },
  {
    text: "We were prepping our house for sale and needed paint touch-ups, baseboard repairs, and smart lock installation. The technician was courteous, tidy, and efficient. The place looked fantastic afterwards!",
    author: "Claire B.",
    location: "The Beaches, Toronto",
    service: "Smart Locks & Paint Repair",
  },
  {
    text: "Reached out for help restoring our backyard deck and couldn't be happier. They replaced loose boards, sanded, and sealed everything cleanly. Even gave tips for maintaining it through winter.",
    author: "Tyrese J.",
    location: "Etobicoke, Toronto",
    service: "Deck Restoration",
  },
];

function Testi() {
  const swiperRef = useRef(null);

  return (
    <section
      style={{
        position: "relative",
        background:
          "linear-gradient(135deg, #00084c 0%, #07125e 52%, #000638 100%)",
        color: "#ffffff",
        padding: "5rem 0 4.5rem 0",
        overflow: "hidden",
      }}
    >
      {/* Ambient Liquid Glow Accents */}
      <div
        style={{
          position: "absolute",
          top: "-120px",
          left: "-80px",
          width: "360px",
          height: "360px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(241, 89, 58, 0.22) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "-120px",
          right: "-60px",
          width: "380px",
          height: "380px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(182, 20, 20, 0.22) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <Container
        style={{ maxWidth: "1260px", position: "relative", zIndex: 2 }}
      >
        <div className="text-center mb-5">
          <h2
            className="mb-2"
            style={{
              color: "#ffffff",
              fontSize: "clamp(1.9rem, 3.6vw, 2.75rem)",
              fontWeight: "800",
              letterSpacing: "-0.025em",
            }}
          >
            What Our GTA Clients Say
          </h2>
          <p
            className="mx-auto mb-0"
            style={{
              maxWidth: "560px",
              color: "rgba(226, 232, 240, 0.84)",
              fontSize: "0.98rem",
              lineHeight: "1.6",
            }}
          >
            Real reviews from homeowners across Toronto, Scarborough, North
            York, and Etobicoke.
          </p>
        </div>

        <Swiper
          className="testi-swiper"
          modules={[Pagination, Autoplay]}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          pagination={{ clickable: true, el: ".testi-pagination" }}
          autoplay={{ delay: 6000, disableOnInteraction: true }}
          spaceBetween={20}
          slidesPerView={1}
          breakpoints={{
            768: { slidesPerView: 2, spaceBetween: 24 },
            1100: { slidesPerView: 3, spaceBetween: 24 },
          }}
        >
          {testimonials.map((item, index) => (
            <SwiperSlide
              key={index}
              style={{ height: "auto", display: "flex" }}
            >
              <div
                className="liquid-glass-dark-card p-3 p-sm-4 d-flex flex-column justify-content-between w-100"
                style={{ minHeight: "250px" }}
              >
                <div>
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <div
                      className="d-flex align-items-center"
                      style={{ gap: "4px" }}
                    >
                      {[...Array(5)].map((_, i) => (
                        <FaStar
                          key={i}
                          size={14}
                          style={{ color: "#fbbf24" }}
                        />
                      ))}
                    </div>
                    <FaQuoteLeft
                      size={18}
                      style={{ color: "rgba(241, 89, 58, 0.65)" }}
                    />
                  </div>

                  <p
                    className="mb-4"
                    style={{
                      fontSize: "0.94rem",
                      lineHeight: "1.68",
                      color: "rgba(248, 250, 252, 0.92)",
                      fontWeight: "400",
                    }}
                  >
                    &ldquo;{item.text}&rdquo;
                  </p>
                </div>

                <div
                  className="pt-3"
                  style={{ borderTop: "1px solid rgba(255, 255, 255, 0.14)" }}
                >
                  <div
                    className="d-flex flex-wrap align-items-center justify-content-between"
                    style={{ gap: "10px" }}
                  >
                    <div>
                      <div
                        style={{
                          fontWeight: "700",
                          fontSize: "0.94rem",
                          color: "#ffffff",
                        }}
                      >
                        {item.author}
                      </div>
                      <div
                        style={{
                          fontSize: "0.78rem",
                          color: "rgba(203, 213, 225, 0.85)",
                        }}
                      >
                        {item.location}
                      </div>
                    </div>
                    <span
                      className="d-inline-flex align-items-center px-2 py-1"
                      style={{
                        gap: "5px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(241, 89, 58, 0.18)",
                        border: "1px solid rgba(241, 89, 58, 0.35)",
                        fontSize: "0.72rem",
                        fontWeight: "600",
                        color: "#fde68a",
                        whiteSpace: "nowrap",
                      }}
                    >
                      <FaCheckCircle
                        size={10}
                        style={{ color: "#f1593a", flexShrink: 0 }}
                      />
                      <span>{item.service}</span>
                    </span>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Clean Centered Navigation Bar Below Cards (Zero Overlap on All Screens) */}
        <div
          className="d-flex align-items-center justify-content-center"
          style={{ gap: "18px", paddingTop: "28px" }}
        >
          <button
            type="button"
            aria-label="Previous testimonial"
            onClick={() => swiperRef.current?.slidePrev()}
            className="testi-nav-btn"
          >
            <FaChevronLeft size={14} />
          </button>

          <div className="testi-pagination d-flex align-items-center justify-content-center" />

          <button
            type="button"
            aria-label="Next testimonial"
            onClick={() => swiperRef.current?.slideNext()}
            className="testi-nav-btn"
          >
            <FaChevronRight size={14} />
          </button>
        </div>
      </Container>
    </section>
  );
}

export default Testi;
