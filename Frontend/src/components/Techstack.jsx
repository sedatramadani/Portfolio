import { MdWeb } from "react-icons/md";
import { FaExternalLinkAlt } from "react-icons/fa";

export default function TechStack() {
  return (
    <div className="col-span-1 md:col-span-2 mt-6 pt-6 border-t border-gray-800 flex flex-col md:flex-row gap-8 w-full anim">
      <h3 className="text-xl font-extrabold text-[#b7c9d8] md:w-[180px] anim">
        Web Development Stack
      </h3>

      <div className="flex-1 anim">
        <h4 className="flex items-center gap-2 text-white mb-2 font-semibold anim">
          Frontend <MdWeb />
        </h4>
        <p className="text-gray-400 text-sm leading-relaxed anim">
          React.js, HTML5, CSS3, modern JavaScript. Clean and dynamic UI.
        </p>
      </div>

      <div className="flex-1 anim">
        <h4 className="text-white mb-2 font-semibold anim">Other Skills</h4>
        <p className="text-gray-400 text-sm leading-relaxed anim">
          Context API, React Router, Tailwind CSS, API integration, responsive
          and accessible applications.
        </p>
      </div>

      <div className="flex-1 anim">
        <h4 className="text-white mb-2 font-semibold anim">Projects</h4>
        <p className="text-gray-400 text-sm leading-relaxed anim mb-3">
          Featured application and active web projects:
        </p>
        <div className="flex flex-wrap gap-2">
          {/* Replace 'https://your-project-link.com' with your app URL */}
          <a
            href="https://my-spot.sedatramadani23mk.workers.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium text-[#b7c9d8] hover:text-white bg-gray-800/80 hover:bg-gray-700 px-3 py-1.5 rounded-md transition-colors inline-flex items-center gap-1.5"
          >
            My Spot <FaExternalLinkAlt className="text-[10px]" />
          </a>
        </div>
      </div>
    </div>
  );
}
