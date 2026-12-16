import DonorForm from "../../components/DonorForm";
import NavBar from "../../components/Navbar";

function Donor() {
  return (
    <div className="min-h-screen bg-orange-50">
      <NavBar />

      {/* Donor Header */}
      <div className="flex flex-col items-center text-center pt-16 px-4 ">
        <p className="bg-red-200 rounded-full px-5 py-2 text-red-600 font-semibold mb-4">
          We can make a difference
        </p>

        <h3 className="text-3xl md:text-4xl font-bold text-gray-900">
          Let's Donate and Save Lives.
        </h3>

        {/* <p className="text-gray-500 mt-4 max-w-xl">
          Your one donation can bring hope to someone in need. Become a blood
          donor and be part of a lifesaving community.
        </p> */}
      </div>

      {/* Donor Form Section */}
      <div className="py-12">
        <DonorForm />
      </div>
    </div>
  );
}

export default Donor;