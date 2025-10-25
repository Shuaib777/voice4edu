// components/TicketForm.jsx
import React, { useState } from "react";
import axios from "axios";
import { staticData } from "../data";

const TicketForm = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [selectedSchool, setSelectedSchool] = useState("");
  const [issueType, setIssueType] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post(
        "/api/tickets",
        {
          title,
          description,
          city: selectedCity,
          school: selectedSchool,
          issueType,
        },
        { withCredentials: true }
      );
      // Reload the page to see the new ticket
      window.location.reload();
    } catch (error) {
      setError(error.response?.data?.message || "Failed to create ticket");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-richblack-800 text-white flex flex-col items-center justify-center">
      <div className="max-w-md w-full bg-richblack-700 p-6 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold mb-6">Raise a New Ticket</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="title" className="block text-sm font-medium mb-2">
              Title
            </label>
            <input
              type="text"
              id="title"
              className="w-full p-2 border border-gray-600 rounded-md text-black"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>
          <div>
            <label
              htmlFor="issueType"
              className="block text-sm font-medium mb-2"
            >
              Issue Type
            </label>
            <select
              id="issueType"
              className="w-full p-2 border border-gray-600 rounded-md text-black"
              value={issueType}
              onChange={(e) => setIssueType(e.target.value)}
              required
            >
              <option value="" disabled className="text-gray-400">
                Select an issue type
              </option>
              <option value="Maintenance" className="text-black">
                Maintenance
              </option>
              <option value="Safety" className="text-black">
                Safety
              </option>
              <option value="Resources" className="text-black">
                Resources
              </option>
              <option value="Infrastructure" className="text-black">
                Infrastructure
              </option>
              <option value="Other" className="text-black">
                Other
              </option>
            </select>
          </div>
          <div>
            <label htmlFor="city" className="block text-sm font-medium mb-2">
              City
            </label>
            <select
              id="city"
              className="w-full p-2 border border-gray-600 rounded-md text-black"
              value={selectedCity}
              onChange={(e) => {
                const city = e.target.value;
                setSelectedCity(city);
                setSelectedSchool("");
              }}
            >
              <option value="" disabled className="text-gray-400">
                Select a city
              </option>
              {staticData
                .flatMap((state) => state.cities)
                .map((cityData) => (
                  <option
                    key={cityData.city}
                    value={cityData.city}
                    className="text-black"
                  >
                    {cityData.city}
                  </option>
                ))}
            </select>
          </div>
          <div>
            <label htmlFor="school" className="block text-sm font-medium mb-2">
              School
            </label>
            <select
              id="school"
              className="w-full p-2 border border-gray-600 rounded-md text-black"
              value={selectedSchool}
              onChange={(e) => setSelectedSchool(e.target.value)}
            >
              <option value="" disabled className="text-gray-400">
                Select a school
              </option>
              {staticData
                .flatMap((state) => state.cities)
                .find((cityData) => cityData.city === selectedCity)
                ?.schools.map((school) => (
                  <option
                    key={school.id}
                    value={school.name}
                    className="text-black"
                  >
                    {school.name}
                  </option>
                ))}
            </select>
          </div>
          <div>
            <label
              htmlFor="description"
              className="block text-sm font-medium mb-2"
            >
              Description
            </label>
            <textarea
              id="description"
              className="w-full p-2 border border-gray-600 rounded-md text-black"
              rows="6"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>
          <button
            type="submit"
            className="bg-blue-100 text-white py-2 px-4 rounded-md hover:bg-blue-200 transition duration-200"
            disabled={loading}
          >
            {loading ? "Submitting..." : "Submit Ticket"}
          </button>
          {error && <p className="text-red-500 mt-4">{error}</p>}
        </form>
      </div>
    </div>
  );
};

export default TicketForm;
