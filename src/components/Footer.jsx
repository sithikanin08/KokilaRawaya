import logoWhite from '../assets/whitelogo2.png';

const Footer = () => {
    return (
        <footer className="bg-brand-black text-white py-12 border-t border-gray-800">
            <div className="container mx-auto px-6 text-center">
                <img
                    src={logoWhite}
                    alt="Kokila Rawaya"
                    className="h-24 mx-auto mb-6 object-contain opacity-90"
                />
                <p className="text-gray-400 mb-8 max-w-md mx-auto">
                    A Sinhala & Tamil New Year Cultural Event by AIESEC in SLIIT.
                </p>
                <div className="h-px w-24 bg-brand-red mx-auto mb-8 opacity-50"></div>
                <p className="text-sm text-gray-500">
                    &copy; {new Date().getFullYear()} Organized by AIESEC in SLIIT. All rights reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
