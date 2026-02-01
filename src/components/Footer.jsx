import aisWhiteLogo from '../assets/ais_white.png';
import whiteBlackLogo from '../assets/white-black-logo.png';
import kokilaLogo from '../assets/whitelogo2.png';

const Footer = () => {
    return (
        <footer className="bg-brand-black text-white py-12 border-t border-gray-800">
            <div className="container mx-auto px-6 flex flex-col items-center text-center">

                {/* Logos */}
                <div className="flex flex-wrap justify-center items-center gap-8 mb-8">
                    <img
                        src={whiteBlackLogo}
                        alt="AIESEC Logo"
                        className="h-10 md:h-12 object-contain opacity-90"
                    />
                    <div className="h-8 w-px bg-gray-700 hidden md:block"></div>
                    <img
                        src={aisWhiteLogo}
                        alt="AIESEC in SLIIT"
                        className="h-10 md:h-12 object-contain opacity-90"
                    />
                    <div className="h-8 w-px bg-gray-700 hidden md:block"></div>
                    <img
                        src={kokilaLogo}
                        alt="Kokila Rawaya"
                        className="h-10 md:h-12 object-contain opacity-90"
                    />
                </div>

                {/* Description Text */}
                <p className="text-gray-400 mb-8 max-w-4xl text-sm leading-relaxed text-center mx-auto">
                    AIESEC in SLIIT is a local chapter of AIESEC Sri Lanka, a non-governmental not-for-profit organization. AIESEC is a global youth-led organization striving to achieve peace and fulfillment of humankind's potential by activating leadership qualities in youth through learning from practical experiences in challenging environments. Together with partner organizations, AIESEC facilitates a network of cross-cultural exchanges in the form of volunteering experiences and professional internships.
                </p>

                <div className="h-px w-24 bg-brand-red mx-auto mb-8 opacity-50"></div>

                <p className="text-xs text-gray-500">
                    &copy; {new Date().getFullYear()} Organized by AIESEC in SLIIT. All rights reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
