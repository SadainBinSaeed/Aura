import React from 'react';
import blockbg from '../assets/images/blocksbg.svg'

const Form = () => {
  return (
    <div style={{ backgroundImage: `url("${blockbg}")` }} className="bg-no-repeat bg-left-bottom min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-4xl bg-white p-8 rounded-lg shadow">
        <div className="text-center mb-8">
          <p className="text-sm text-gray-600">Get In touch</p>
          <h2 className="text-3xl font-bold text-gray-900">Let's Start A Conversation</h2>
        </div>
        <form className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input
              type="text"
              placeholder="First Name*"
              className="border border-gray-300 rounded-md p-3 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="text"
              placeholder="Last Name"
              className="border border-gray-300 rounded-md p-3 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="email"
              placeholder="Email*"
              className="border border-gray-300 rounded-md p-3 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <select
              className="border border-gray-300 rounded-md p-3 w-full bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Subject</option>
              <option value="general">General Inquiry</option>
              <option value="support">Support</option>
              <option value="feedback">Feedback</option>
            </select>
          </div>
          <textarea
            placeholder="Message"
            rows={4}
            className="border border-gray-300 rounded-md p-3 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          ></textarea>
          <div className="text-center">
            <button
              type="submit"
              className="bg-blue-500 text-white px-8 py-3 rounded-md hover:bg-blue-600 transition duration-300"
            >
              Submit &rarr;
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Form;
