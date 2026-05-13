import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-indigo-100 to-blue-100">

      <h1 className="text-4xl font-bold mb-8">
        Home Page
      </h1>

      <Link
        to="/forgot-password"
        className="bg-indigo-600 text-white px-6 py-3 rounded-xl"
      >
        Forgot Password
      </Link>

    </div>
  );
};

export default Home;