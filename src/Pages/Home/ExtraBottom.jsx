import { MdLocalPhone } from "react-icons/md";

const ExtraBottom = () => {
  return (
    <div
      className="bg-cover bg-center py-32 text-center relative"
      style={{
        backgroundImage: "url('Feel-Free-To-Contact-Our-Team-Today.webp')",
      }}
    >
      <div className="absolute inset-0 bg-blue-900/60"></div>
      <div className="relative font-urbanist z-10 text-white">
        <h1 className="text-5xl font-bold  mb-4">
           Get In Touch With Our Team For More Information.
        </h1>
        <p className="text-lg max-w-2xl mx-auto">Our experienced team is ready to deliver the results you’re looking for</p>
        <p className="text-lg max-w-2xl mx-auto">
           contact us 
today.
        </p>
        <div className="flex justify-center mt-10 items-center gap-3 ">
          <MdLocalPhone className="text-3xl" />
          <h1 className="text-3xl font-bold  tracking-wider">01700649963</h1>
        </div>
      </div>
    </div>
  );
};

export default ExtraBottom;
