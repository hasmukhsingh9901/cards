import Image from "next/image";

const NavigateIcon = () => {
  return (
    <div className="absolute top-0 right-0  w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center shadow-md cursor-pointer hover:scale-105 transition">
      <div className="absolute top-2 right-2 translate-x-1/2 -translate-y-1/2  w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center shadow-md z-20">
            <span className="text-2xl">↗</span>
          </div>

    </div>
  );
};

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f4f4f4] p-6">
      
      <div className="relative">
        
        {/* Card */}
        <div className="w-[320px] h-[320px] bg-white rounded-[32px] shadow-md p-6 flex flex-col justify-between relative">
          
          {/* Top-right cut extension */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-[#f4f4f4] rounded-bl-[32px]"></div>

          {/* Icon */}
          <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center z-10">
            <span className="text-2xl">🎓</span>
          </div>

          {/* Text */}
          <h2 className="text-2xl font-semibold text-black z-10 leading-snug">
            Student Information System
          </h2>

          {/* Arrow Circle */}
         
        </div>

      </div>
    </div>
  );
}