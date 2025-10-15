import { FaFilm } from "react-icons/fa";
import { CiStar } from "react-icons/ci";
import { FaFilter } from "react-icons/fa";

const Service = () => {
    const services = [
        {
            title: "Latest Movies",
            description: "Watch the latest movies as soon as they are released in high quality without interruptions.",
            icon: <FaFilm size={40} className="text-red-500" />
        },
        {
            title: "Favorites List",
            description: "Keep your favorite movies in one place to watch them later easily.",
            icon: <CiStar size={40} className="text-yellow-500" />
        },
        {
            title: "Advanced Filtering",
            description: "Filter movies easily by genre, rating, release year, and actors.",
            icon: <FaFilter size={40} className="text-blue-500" />
        },
    ];

    return (
        <div id="services" className="max-w-5xl mx-auto p-4 pb-32 text-center">
            <h2 className="text-3xl font-bold mb-10 ">Our Website Features</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {services.map((service, index) => (
                    <div key={index} className="bg-white rounded-xl shadow p-6 hover:shadow-lg transition">
                        <div className="mb-4 flex justify-center">
                            {service.icon}
                        </div>
                        <h3 className="text-xl font-semibold mb-2 text-black">{service.title}</h3>
                        <p className="text-gray-600">{service.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Service;
