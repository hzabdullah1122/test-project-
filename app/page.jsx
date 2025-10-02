"use client";


export default function LoginModal({ onClose }) {
  return (
    <div className="bg-white flex items-center rounded-2xl justify-center p-4">
      <div className="w-lg max-w-2xl bg-white p-8 relative shadow-sm">
       
        <h2 className="text-lg font-bold text-black mb-1">Login to Continue</h2>
        <p className="text-sm text-[#6b7280] mb-5">Please enter your credential to signing</p>
        <button className="w-full flex items-center gap-5 border border-gray-200 rounded-lg bg-gray-100 px-4 py-3 mb-4 hover:bg-gray-200 transition">
          <img
            alt="Google logo with red, yellow, green and blue colors"
            className="flex-shrink-0"
            height="24"
            src="social comp.svg"
            width="24"
          />
          <span className="text-black text-sm font-normal">Login with Google</span>
        </button>
        <button className="w-full flex items-center gap-5 border border-gray-200 rounded-lg bg-gray-100 px-4 py-3 mb-4 hover:bg-gray-200 transition">
          <img
            alt="Apple logo black silhouette of an apple with a bite"
            className="flex-shrink-0"
            height="24"
            src="social comp (1).svg"
            width="24"
          />
          <span className="text-black text-sm font-normal">Login with Apple</span>
        </button>
        <button className="w-full flex items-center gap-5 border border-gray-200 rounded-lg bg-gray-100 px-4 py-3 hover:bg-gray-200 transition">
          <img
            alt="Microsoft logo with four colored squares in red, green, blue and yellow"
            className="flex-shrink-0"
            height="24"
            src="microsoft-5 1.svg"
            width="24"
          />
          <span className="text-black text-sm font-normal">Login with Microsoft</span>
        </button>
      </div>
    </div>
  );
}