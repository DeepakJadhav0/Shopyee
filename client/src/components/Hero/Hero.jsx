import React from "react";
import { motion } from "framer-motion";
import PageCart from "../Cart/PageCart";

export default function Hero() {
  return (
    <section className="h-[600px] relative md:h-[800px] w-screen bg-hero bg-no-repeat bg-cover bg-[url('/shopyee_home.jpg')] bg-center py-20">

      <div className="container mx-auto flex justify-around h-full">

        <motion.div
          className="flex flex-col justify-center"
          initial={{ opacity: 0, x: 300 }} // start 100px to the right, invisible
          animate={{ opacity: 1, x: 0 }}  // animate to original position
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <div className="font-semibold flex items-center uppercase mb-3">
            <div className="w-10 h-[2px] mr-3 bg-cyan-700"></div>
            Hot Trend
          </div>

          <h1 className="uppercase text-[55px] md:text-[100px] font-bold mb-4">
            Fresh Fashion Finds
            <br />
            <span className="font-light">new collection</span>
          </h1>

          <p className="self-start text-gray-900 no-underline uppercase font-semibold border-b-2 border-primary">
            Discover More
          </p>
        </motion.div>

      </div>
    </section>
  );
}
