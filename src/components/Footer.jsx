import { Linkedin, Github, Twitter, Mail } from 'lucide-react';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const socialLinks = [
        { icon: Linkedin, href: 'https://www.linkedin.com/in/sanket-pithava-352336259', label: 'LinkedIn' },
        { icon: Mail, href: 'mailto:sanketpupwork@gmail.com', label: 'Email' },
    ];

    return (
        <footer className="bg-gray-900 text-white py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center space-y-6">
                    {/* Branding */}
                    <div>
                        <h3 className="text-2xl font-bold mb-2">
                            Sanket<span className="text-primary-500">.Dev</span>
                        </h3>
                        <p className="text-gray-400">Building digital experiences that matter.</p>
                    </div>

                    {/* Social Links */}
                    <div className="flex justify-center gap-4">
                        {socialLinks.map((social, index) => {
                            const Icon = social.icon;
                            return (
                                <a
                                    key={index}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={social.label}
                                    className="bg-gray-800 hover:bg-primary-600 p-3 rounded-lg transition-colors"
                                >
                                    <Icon size={20} />
                                </a>
                            );
                        })}
                    </div>

                    {/* Divider */}
                    <div className="border-t border-gray-800 pt-6">
                        <p className="text-gray-400 text-sm mb-2">
                            © {currentYear} Sanket Pithava. All rights reserved.
                        </p>
                        <p className="text-gray-500 text-sm">
                            Designed & Developed with React & TailwindCSS
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
