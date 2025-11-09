import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../Navbar/Navbar";

const Hero = () => {
  return (
    <section className="flex justify-around flex-col">
      <article id="secondpage">
        <Navbar />
      </article>
      <article id="first-page">
        <div className="relative flex justify-around gap-5">
          <div className="">
            <header>
              <img
                className="w-[500px] h-[500px] spin-slow"
                src="..\src\Assets\HeroMandala.png"
                alt="img"
              />
            </header>
            <main>
              <img
                src="src\Assets\VFilmsLogo.png"
                className="w-[30%] h-[40%]  absolute top-[37vh] left-[22vw] transform -translate-x-1/2 -translate-y-1/2"
                alt="logo"
              />
            </main>
          </div>
          <div className="w-[40%] flex flex-col justify-around ">
            <h1 className=" text-[#103356] text-center text-7xl text-wrap font-island leading-tight mb-8">
              Varnan is where stories find their voice and form
            </h1>

            {/* Films . Brands . Art */}
            <h2 className="text-[38px] text-[#E4552E] text-wrap text-center font-light tracking-wide mb-14">
              Films . Brands . Art
            </h2>

            {/* Paragraph Text */}
            <p className="max-w-[850px] text-lg text-wrap leading-8 text-center text-[#343434]">
              Since 2009, we’ve been telling stories – stories of people, their
              journeys, and the places that shape them. Some begin in polished
              boardrooms, others in humble village squares. But every story
              starts the same way – by listening with intention. We believe it
              takes trust, patience, and an eye for the unseen to capture what
              truly matters. V don’t just tell stories – V honor them.
            </p>
          </div>
        </div>
      </article>
    </section>
  );
};

export default Hero;
