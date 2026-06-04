import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import heroImg from "@/assets/category-eyeglasses.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Arihant Optical" },
      { name: "description", content: "Family-run luxury optical house since 1987." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <div className="text-xs uppercase tracking-[0.3em] text-bronze">Our story</div>
        <h1 className="mt-3 font-serif text-5xl md:text-6xl">
          Crafted with intention
          <br />
          since 1987.
        </h1>
      </motion.div>
      <img
        src={heroImg}
        alt=""
        className="w-full aspect-[16/9] object-cover rounded-[2.5rem] shadow-luxe"
        loading="lazy"
      />
      <div className="mt-16 prose prose-lg max-w-3xl mx-auto text-foreground/80 font-serif text-xl leading-relaxed">
        <p>
          At Arihant Opticals, we are passionate about helping you find the perfect pair of glasses.
          Our extensive collection includes the latest trends and styles at unbeatable prices. With
          years of experience in the industry, our dedicated team is here to assist you in making
          the best choice for your vision needs. Join us in exploring the world of eyewear and
          discover quality, comfort, and style all in one place.
        </p>
        <p className="mt-6">
          We work directly with workshops in Pandharpur, Mangalwedha and Sangola, importing only
          what we'd wear ourselves. Every frame is hand-inspected, every lens polished to
          perfection.
        </p>
      </div>
    </div>
  );
}
