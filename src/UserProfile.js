import { useState } from "react";

export default function UserProfile() {
  const [userProfile, setUserProfile] = useState({
    name: "Zulbadam Batdelger",
    email: "zulbadamz@gmail.com",
    address: {
      street: "",
      city: "",
      country: "",
    },
  });

  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("");

  const updateAddress = () => {
    setUserProfile((prev) => ({
      ...prev,
      address: {
        street: street,
        city: city,
        country: country,
      },
    }));
  };

  return (
    <div className="p-6 max-w-md mx-auto space-y-4">
      <h1 className="text-2xl font-bold mb-4">User Profile</h1>

      {/* INPUTS */}
      <div className="space-y-2 flex flex-col">
        <input
          type="text"
          placeholder="Street"
          value={street}
          onChange={(e) => setStreet(e.target.value)}
          className="w-full p-2 border rounded"
        />
        <input
          type="text"
          placeholder="City"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="w-full p-2 border rounded"
        />
        <input
          type="text"
          placeholder="Country"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          className="w-full p-2 border rounded"
        />

        <button
          onClick={updateAddress}
          className="px-4 py-2 bg-yellow-500 text-white rounded"
        >
          Update Address
        </button>
      </div>

      {/* DISPLAY */}
      <div className="mt-6 p-4 border rounded bg-gray-50">
        <h2 className="text-lg font-semibold mb-2">Current Profile:</h2>

        <p><strong>Name:</strong> {userProfile.name}</p>
        <p><strong>Email:</strong> {userProfile.email}</p>
        <p><strong>Street:</strong> {userProfile.address.street}</p>
        <p><strong>City:</strong> {userProfile.address.city}</p>
        <p><strong>Country:</strong> {userProfile.address.country}</p>
      </div>
    </div>
  );
}
