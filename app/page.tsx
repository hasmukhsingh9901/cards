const NavigateIcon = ({ icon = "↗", size = "w-16 h-16" }) => {
  return (
    <div
      className={`${size} bg-white rounded-full flex items-center justify-center cursor-pointer hover:scale-105 transition`}
    >
      <span className="text-3xl text-slate-500">{icon}</span>
    </div>
  );
};

const Card = ({
  title = "Student Information System",
  iconText = "Icons",
}) => {
  return (
    <div className="relative">
      {/* Card */}
      <div className="w-[320px] h-80 bg-white rounded-4xl p-6 flex flex-col justify-between relative">
        
        {/* Top-right cut extension */}
        <div className="absolute top-0 right-0 w-24 h-24 bg-[#f4f4f4] rounded-bl-4xl flex items-center justify-center">
          <NavigateIcon />
        </div>

        {/* Icon */}
        <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center z-10">
          <span className="text-2xl text-slate-700">{iconText}</span>
        </div>

        {/* Text */}
        <h2 className="text-2xl font-semibold text-black z-10 leading-snug">
          {title}
        </h2>
      </div>
    </div>
  );
};

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f4f4f4] p-6">
      
      {/* Example usage */}
      <Card
        title="Student Information System"
        iconText="🎓"
      />

    </div>
  );
}