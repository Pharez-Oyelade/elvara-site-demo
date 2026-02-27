import React from "react";

const Heritage = () => {
  const heritageData = [
    {
      title: "Culture",
      description:
        "Rooted in the rich tapestry of Nigerian heritage, Elvara celebrates the elegance and stories woven into every thread.",
    },
    {
      title: "Comfort",
      description:
        "Made with premium fabrics and designed for everyday wear, Elvara pieces are crafted to move with you, blending seamlessly into your life.",
    },
    {
      title: "Elegance",
      description:
        "Timeless silhouettes meet modern design. Each piece is thoughtfully created to bring a touch of sophistication to your wardrobe.",
    },
  ];
  return (
    <section className="py-20 px-10">
      <div className="text-center font-serif text-elvara-charcoal text-4xl mb-10">
        Our Heritage
      </div>

      <div className="grid grid-cols-3 gap-4">
        {heritageData.map((item, index) => (
          <div
            key={index}
            className="flex flex-col items-start border-r-2 border-gray-300 px-3"
          >
            <h3 className="font-serif text-elvara-charcoal text-2xl">
              {item.title}
            </h3>
            <p className="font-montserrat text-elvara-charcoal/60 text-sm">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Heritage;
