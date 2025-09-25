import React from "react";
import Image from "next/image";
import { Volleyball } from "lucide-react";

export default function LoginView() {
  return (
    <div className="p-10 flex flex-col items-center gap-10">
      {/* Header avec logo et nom */}
      <div className="flex justify-between items-center w-full">
        <Image src="/image.png" alt="image.png" width={70} height={60} />
        <div className="flex items-center gap-8 ml-10 text-lg">
          <span className="cursor-pointer transition-colors duration-300 hover:text-[#6E07F3]">
            Mentorship
          </span>
          <button className="px-4 py-2 rounded-full border border-[#6E07F3] text-[#6E07F3] font-normal transition-colors duration-300 hover:bg-[#6E07F3] hover:text-white cursor-pointer">
            Say Hello
          </button>
        </div>
      </div>

      {/* Titre principal */}
      <h1 className="text-[#0a0a0a] font-sans text-center font-bold text-4xl sm:text-3xl md:text-5xl leading-snug">
        Designer, Frontend Developer & Mentor
      </h1>

      {/* Sous-texte */}
      <p className="text-center text-lg sm:text-xl md:text-2xl">
        I design and code beautifully simple things, and I love what I do.
      </p>

      {/* Avatar */}
      <Image
        src="/mf-avatar.svg"
        alt="mf-avatar.svg"
        width={180}
        height={180}
        className="mt-6"
      />

      {/* Hero image + intro */}
      <div className="flex flex-col items-center text-center">
        <Image
          src="/hero-devices.svg"
          alt="hero-devices.svg"
          width={900}
          height={200}
          className="mt-10 mx-auto"
        />
        <div className="bg-[#6E07F3] w-screen p-50 flex justify-center mt-20 relative  ">
          <div className="max-w-3xl text-center text-white space-y-7">
            <h2 className="text-3xl font-semibold">
              Hi, I’m Matt. Nice to meet you.
            </h2>
            <p className="font-normal text-lg md:text-xl text-center">
              Since beginning my journey as a freelance designer 12 years ago,
              I've done remote work for agencies, consulted for startups, and
              collaborated with talented people to create digital products for
              both business and consumer use. I'm quietly confident, naturally
              curious, and perpetually working on improving my chops.
            </p>
          </div>
        </div>

        {/* Section Designer / Dev / Mentor */}
        <div className="flex items-stretch justify-center text-center mt-10 ">
          <div className="flex flex-col bg-white px-10 py-10 rounded-lg shadow-lg text-center w-full max-w-6xl">
            <div className="flex justify-center divide-x divide-gray-300">
              {/* Designer */}
              <div className="w-1/3 px-8 text-center space-y-4">
                <h3 className="text-xl font-bold text-black">Designer</h3>
                <p>
                  I value simple content structure, clean design patterns, and
                  thoughtful interactions.
                </p>
                <p className="text-[#6E07F3] mb-1">Things I enjoy designing:</p>
                <p>UX, UI, Web, Apps, Logos</p>
                <h4 className="text-[#6E07F3] mb-1">Design Tools:</h4>
                <p>Affinity Designer</p>
                <p>Figma</p>
                <p>Pen & Paper</p>
                <p>Sketch</p>
              </div>

              {/* Frontend Developer */}
              <div className="w-1/3 px-8 text-center space-y-4">
                <h3 className="text-xl font-bold text-black">Frontend Developer</h3>
                <p>
                  I like to code things from scratch, and enjoy bringing ideas
                  to life in the browser.
                </p>
                <p className="text-[#6E07F3] mb-1">Languages I speak:</p>
                <p>HTML, Pug, Slim, CSS, Sass, Git</p>
                <h4 className="text-[#6E07F3] mb-1">Dev Tools:</h4>
                <p>Astro JS</p>
                <p>Bitbucket</p>
                <p>Bootstrap</p>
                <p>Bulma</p>
                <p>Codekit</p>
                <p>Github</p>
                <p>Netlify</p>
                <p>Tailwind CSS</p>
                <p>VS Code</p>
              </div>

              {/* Mentor */}
              <div className="w-1/3 px-8 text-center space-y-4">
                <h3 className="text-xl font-bold text-black">Mentor</h3>
                <p>
                  I genuinely care about people, and love helping new developers
                  work on their craft.
                </p>
                <p className="text-[#6E07F3] mb-1">Experiences I draw from:</p>
                <p>UX/UI, Product design, Freelancing</p>
                <h4 className="text-[#6E07F3] mb-1">Mentor Stats:</h4>
                <p>9+ years experience</p>
                <p>30+ short courses</p>
                <p>65+ bootcamps</p>
                <p>250+ students</p>
                <p>2,500+ mentor sessions</p>
                <p>60+ group critiques</p>
                <p>18,000+ bits of feedback</p>
              </div>
            </div>
          </div>
        </div>

        {/* My Recent Work */}
        <div className="text-center mt-20 w-full max-w-6xl">
          <p className="font-semibold font-sans text-[#141c3a] text-2xl md:text-3xl">
            My Recent Work
          </p>
          <p className="mt-4">
            Here are a few past design projects I've worked on. Want to see
            more?{" "}
            <a href="mailto:to8963@gmail.com">
              <span className="text-[#1a8cff] cursor-pointer">Email me.</span>
            </a>
          </p>

          {/* Grid des images */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-10">
            {/* Toutes les images avec hover + bouton */}
            <div className="relative inline-block overflow-hidden rounded-xl shadow-xl group">
              <Image
                src="/wfdesignbuild.png"
                alt="wfdesignbuild.png"
                width={600}
                height={600}
                className="rounded-lg shadow-lg transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-[#141c3a]/60 backdrop-blur-sm rounded-xl scale-90 opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100">
                <span className="text-white font-medium text-center text-lg sm:text-xl px-4 ">
                  High-end, custom residential renovaters serving Fraser Valley homeowners.
                  <p>
                    <button className="py-1 px-4 mt-9 rounded-full border border-[#6E07F3] text-white font-normal transition-colors duration-300 hover:bg-[#6E07F3] hover:text-white">
                      Visit Website <span className="text-sm">{">"}</span>
                    </button>
                  </p>
                </span>
              </div>
            </div>

            <div className="relative inline-block overflow-hidden rounded-xl shadow-xl group">
              <Image
                src="/burkettandco.png"
                alt="burkettandco.png"
                width={600}
                height={600}
                className="rounded-lg shadow-lg transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-[#141c3a]/60 backdrop-blur-sm rounded-xl scale-90 opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100">
                <span className="text-white font-medium text-center text-lg sm:text-xl px-4">
                  Blockchain pioneers bringing transparency, trust, and security to supply.
                  <p>
                    <button className="py-1 px-4 mt-9 rounded-full border border-[#6E07F3] text-white font-normal transition-colors duration-300 hover:bg-[#6E07F3] hover:text-white">
                      Visit Website <span className="text-sm">{">"}</span>
                    </button>
                  </p>
                </span>
              </div>
            </div>

            <div className="relative inline-block overflow-hidden rounded-xl shadow-xl group">
              <Image
                src="/chronicled.png"
                alt="chronicled.png"
                width={600}
                height={600}
                className="rounded-lg shadow-lg transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-[#141c3a]/60 backdrop-blur-sm rounded-xl scale-90 opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100">
                <span className="text-white font-medium text-center text-lg sm:text-xl px-4">
                  Blockchain pioneers bringing transparency, trust, and security to supply.
                  <p>
                    <button className="py-1 px-4 mt-9 rounded-full border border-[#6E07F3] text-white font-normal transition-colors duration-300 hover:bg-[#6E07F3] hover:text-white">
                      Visit Website <span className="text-sm">{">"}</span>
                    </button>
                  </p>
                </span>
              </div>
            </div>

            <div className="relative inline-block overflow-hidden rounded-xl shadow-xl group">
              <Image
                src="/glcsolutions.png"
                alt="glcsolutions.png"
                width={600}
                height={600}
                className="rounded-lg shadow-lg transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-[#141c3a]/60 backdrop-blur-sm rounded-xl scale-90 opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100">
                <span className="text-white font-medium text-center text-lg sm:text-xl px-4">
                  Business savvy tech experts helping forward thinking companies get things done.
                  <p>
                    <button className="py-1 px-4 mt-9 rounded-full border border-[#6E07F3] text-white font-normal transition-colors duration-300 hover:bg-[#6E07F3] hover:text-white">
                      Visit Website <span className="text-sm">{">"}</span>
                    </button>
                  </p>
                </span>
              </div>
            </div>

            <div className="relative inline-block overflow-hidden rounded-xl shadow-lg group">
              <Image
                src="/coupal.png"
                alt="coupal.png"
                width={600}
                height={600}
                className="rounded-lg shadow-lg transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-[#141c3a]/60 backdrop-blur-sm rounded-xl scale-90 opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100">
                <span className="text-white font-medium text-center text-lg sm:text-xl px-4">
                  Vancouver's tower crane rental service and support leader since 1974.
                  <p>
                    <button className="py-1 px-4 mt-9 rounded-full border border-[#6E07F3] text-white font-normal transition-colors duration-300 hover:bg-[#6E07F3] hover:text-white">
                      Visit Website <span className="text-sm">{">"}</span>
                    </button>
                  </p>
                </span>
              </div>
            </div>

            <div className="relative inline-block overflow-hidden rounded-xl shadow-lg group">
              <Image
                src="/wedlerengineering.png"
                alt="wedlerengineering"
                width={600}
                height={600}
                className="transform transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-[#141c3a]/60 backdrop-blur-sm rounded-xl scale-90 opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100">
                <span className="text-white font-medium text-center text-lg sm:text-xl px-4">
                  Results-oriented, responsive and flexible full service civil engineering firm.
                  <p>
                    <button className="py-1 px-4 mt-9 rounded-full border border-[#6E07F3] text-white font-normal transition-colors duration-300 hover:bg-[#6E07F3] hover:text-white">
                      View Website <span className="text-sm">{">"}</span>
                    </button>
                  </p>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bouton Dribbble */}
        <div className="flex items-center justify-center mt-25 w-full max-w-6xl">
          <span className="cursor-pointer transition-colors duration-300 hover:text-[#6E07F3]">
            <button className="px-8 py-3 rounded-full border text-xl border-[#6E07F3] text-[#6E07F3] font-normal transition-colors duration-300 hover:bg-[#6E07F3] hover:text-white flex items-center gap-2 cursor-pointer">
              <Volleyball className="" />
              See more on Dibbble
            </button>
          </span>
        </div>

        {/* Section collaborations */}
        <div className="flex items-center justify-center mt-50 w-full max-w-6xl text-2xl">
          <div>
            <p className="text-black font-bold text-2xl">
              I'm proud to have collaborated with some
            </p>
            <p className="text-black font-bold text-2xl">awesome companies:</p>
          </div>
        </div>

        <div className="flex items-center justify-center mt-20 w-full">
          <div className="grid grid-cols-4 gap-6">
            <Image src="/briteweb.svg" alt="briteweb.svg" width={300} height={200} />
            <Image src="/goodkind.svg" alt="goodkind.svg" width={300} height={200} />
            <Image src="/redstamp.svg" alt="redstamp.svg" width={300} height={200} />
            <Image src="/domain7.svg" alt="domain7.svg" width={300} height={200} />
            <Image src="/designlab.png" alt="designlab.png" width={300} height={200} />
            <Image src="/chronicled.svg" alt="chronicled.svg" width={300} height={200} />
            <Image src="/bldrs.png" alt="bldrs.png" width={300} height={200} />
            <Image src="/serpmetrics.svg" alt="serpmetrics.svg" width={300} height={200} />
          </div>
        </div>
        <div className="items-center font-bold mt-40 bg-[#6E07F3] w-full h-120 font-sans">
  <p className="mt-40 text-white text-3xl">My Startup Projects</p>
        <p className="font-normal text-lg md:text-xl text-center mt-8 text-white">
          <p>I'm a bit of a digital product junky. Over the years I've used hundreds of web and mobile</p>
          <p>apps in different industries and verticals. Eventually, I decided that it would be a fun</p>
          <p>challenge to design and build my own.</p>
          </p>
          
</div>
<div className="grid grid-cols-3 mt-30 gap-50">
  <div className="felx itels-center justify-center rounded-lg shadow-lg  ">
    <div className="flex felx-cols ">
          <Image src="/bootstraplogos.svg" alt=" bootstraplogos.svg" width={200} height={200}/>

    </div>
  </div>
<div>
      <Image src="/baselair.svg" alt=" baselair.svg" width={200} height={200}/>

</div>

<div>
      <Image src="/automalog.svg" alt=" automalog.svg" width={200} height={200}/>

</div>

</div>

      </div>
    </div>
  );
}