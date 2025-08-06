import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-gradient-to-r from-sky-400 via-sky-500 to-sky-600 min-h-screen flex flex-col justify-center items-center px-4 text-white">
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        
        {/* Left Content */}
        <div className="text-center md:text-left space-y-6">
          <h1 className="text-5xl md:text-6xl font-extrabold drop-shadow-lg">
            Hyperlocal Service Connect
          </h1>
          <p className="text-lg md:text-xl font-light text-blue-100">
            Find and book trusted local service providers instantly.  
            From plumbers to tutors, everything you need is just one click away.
          </p>
          <button
            onClick={() => navigate("/service-search")}
            className="bg-white text-sky-600 px-8 py-3 rounded-full font-semibold text-lg shadow-lg hover:bg-sky-100 hover:scale-105 transition-transform duration-300"
          >
            Get Started
          </button>
        </div>

        {/* Right Illustration */}
        <div className="flex justify-center">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3063/3063825.png"
            alt="Services Illustration"
            className="w-72 md:w-96 drop-shadow-xl"
          />
        </div>
      </div>

      {/* Decorative Wave */}
      <div className="absolute bottom-0 w-full overflow-hidden leading-none">
        <svg
          className="relative block w-full h-24"
          viewBox="0 0 1440 320"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill="#ffffff"
            fillOpacity="1"
            d="M0,288L48,272C96,256,192,224,288,192C384,160,480,128,576,117.3C672,107,768,117,864,128C960,139,1056,149,1152,160C1248,171,1344,181,1392,186.7L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          ></path>
        </svg>
      </div>
    </div>
  );
};

export default Home;
