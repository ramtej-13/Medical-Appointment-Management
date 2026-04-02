import React from "react";
import { assets } from "../assets/assets/assets";
const Contact = () => {
  return (
    <div>
      <div className="text-center text-2xl pt-10 text-gray-500">
        <p>
          CONTACT <span className="teetx-gray-700 font-semibold">US</span>
        </p>
      </div>
      <div className="my-10 flex flex-col text-sm  justify-center gap-10 mb-28 md:flex-row">
        <img
          className="w-full md:max-w-[360px]"
          src={assets.contact_image}
          alt="con_img"
        />
        <div className="flex flex-col justify-center items-centere gap-6">
          <p className="font-semibold text-lg text-gray-600">OUR OFFICE</p>
          <p className="text-gray-500">
            00000 Willms Station <br />
            Suite 000, Washington, USA
          </p>
          <p className="text-gray-500">
            Tel: (000) 000-0000
            <br />
            Email: greatstackdev@gmail.com
          </p>
          <p className="text-gray-600 font-semibold text-lg">
            CAREERS AT MEDISYNC
          </p>
          <p className="text-gray-500">
            Learn more about our teams and job openings.
          </p>
          <button className="border border-black text-sm px-8 py-4 hover:bg-black hover:text-white transition-all duration-500">
            EXPLORE JOBS
          </button>
        </div>
      </div>
    </div>
  );
};
export default Contact;