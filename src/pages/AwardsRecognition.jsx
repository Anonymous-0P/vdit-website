import React from "react";
import InnerHero from "../components/InnerHero";

const recognitionImages = [
  "IMG-20260203-WA0039.jpg",
  "image9.png",
  "image8.png",
  "image11.png",
  "image19.jpeg",
  "image22.jpeg",
  "Carrer 360.jpg",
  "image15.png",
  "col.jpg",
  "Seema b award.jpeg",
  "image1.png",
  "IMG-20260122-WA0074.jpg",
  "image12.png",
  "image21.jpeg",
  "image14.png",
  "IMG-20260121-WA0009.jpg",
  "Cancer Hospital Appriciation.jpg",
  "image7.jpeg",
  "image17.png",
  "Screenshot_20260104_082252_Chrome.jpg",
  "UPSC 739 rank KLS VDIT.jpg",
  "Kannada Kalasha 2024.jpg",
  "IMG-20260402-WA0020.jpg",
  "image10.png",
  "20260122_213005.jpg",
  "IEI award details.jpg",
  
  "UPSC.jpg",
  "image18.png",
  "image13.jpeg",
  "image3.jpeg",
  "MOU Russia.jpg",
  "Gate clear 1.jpg",
  "platinum award.jpg",
  "Rossia MoU.jpg",
  "image16.png",
];

const getTitle = (fileName) =>
  fileName
    .replace(/\.[^.]+$/, "")
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const masonryOffsets = [
  "sm:mt-0",
  "sm:mt-8",
  "sm:mt-3",
  "sm:mt-12",
  "sm:mt-5",
  "sm:mt-0",
  "sm:mt-10",
  "sm:mt-4",
];

const AwardsRecognition = () => (
  <main>
    <InnerHero
      title="Awards & Recognition"
      image="/Recognitions/platinum award.jpg"
      breadcrumbs={[
        { label: "About" },
        { label: "Awards & Recognition" },
      ]}
    />

    <section className="max-w-7xl mx-auto px-6 lg:px-10 py-12">
      <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-5 [column-fill:_balance]">
        {recognitionImages.map((fileName, index) => (
          <article
            key={fileName}
            className={`mb-5 break-inside-avoid overflow-hidden rounded-sm bg-white border border-brand/15 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand/10 ${
              masonryOffsets[index % masonryOffsets.length]
            }`}
          >
            <div className="bg-surface-alt">
              <img
                src={`/Recognitions/${fileName}`}
                alt={getTitle(fileName)}
                className="block w-full h-auto"
                loading="lazy"
              />
            </div>
            {/* <div className="p-4 border-t border-brand/10">
              <h2 className="text-brand font-semibold leading-snug">
                {getTitle(fileName)}
              </h2>
            </div> */}
          </article>
        ))}
      </div>
    </section>
  </main>
);

export default AwardsRecognition;
