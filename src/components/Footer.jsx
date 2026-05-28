import {
  FaInstagram,
  FaLinkedin,
  FaEnvelope
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-14">

      <div className="max-w-7xl mx-auto px-6 text-center">

        <h2 className="text-3xl font-bold gradient-text">
          She Can Foundation
        </h2>

        <p className="mt-6 text-gray-400">
          Together we can create opportunities and inspire change.
        </p>

        <div className="flex justify-center gap-8 text-3xl mt-8">

          <a
            href="https://www.instagram.com/_shecanfoundation"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaInstagram className="hover:text-pink-400 transition" />
          </a>

          <a
            href="https://www.linkedin.com/company/shecanfoundation"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedin className="hover:text-blue-400 transition" />
          </a>

          <a href="mailto:president@shecanfoundation.orgs">
            <FaEnvelope className="hover:text-yellow-400 transition" />
          </a>

        </div>

        <p className="mt-10 text-gray-500">
          © 2026 She Can Foundation. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;