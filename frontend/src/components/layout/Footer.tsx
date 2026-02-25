import { Link } from '@tanstack/react-router';
import { Mail, Phone, HelpCircle, FileText, AlertCircle, Car } from 'lucide-react';
import { SiX, SiLinkedin, SiInstagram, SiFacebook } from 'react-icons/si';
import { Separator } from '@/components/ui/separator';

const socialLinks = [
    { icon: SiX, label: 'X (Twitter)', href: 'https://twitter.com/voyello' },
    { icon: SiLinkedin, label: 'LinkedIn', href: 'https://linkedin.com/company/voyello' },
    { icon: SiInstagram, label: 'Instagram', href: 'https://instagram.com/voyello' },
    { icon: SiFacebook, label: 'Facebook', href: 'https://facebook.com/voyello' },
];

const founders = [
    { name: 'Arjun Verma', role: 'Co-founder & CEO' },
    { name: 'Priya Sharma', role: 'Co-founder & CTO' },
    { name: 'Rahul Mehta', role: 'Co-founder & COO' },
];

export default function Footer() {
    const year = new Date().getFullYear();
    const appId = encodeURIComponent(typeof window !== 'undefined' ? window.location.hostname : 'voyello-app');

    return (
        <footer className="border-t bg-card text-card-foreground">
            <div className="container py-12">
                <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
                    {/* Company */}
                    <div className="xl:col-span-1">
                        <div className="flex items-center gap-2 mb-3">
                            <Car className="h-6 w-6 text-primary" />
                            <span className="text-xl font-bold">Voyello</span>
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                            Community-driven carpooling by AVtech. Share rides, save money, and reduce your carbon footprint.
                        </p>
                        <div className="flex items-center gap-3">
                            {socialLinks.map(({ icon: Icon, label, href }) => (
                                <a
                                    key={label}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={label}
                                    className="text-muted-foreground hover:text-primary transition-colors"
                                >
                                    <Icon className="h-5 w-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Products */}
                    <div>
                        <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider text-foreground">Products</h3>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li>
                                <Link to="/rides" className="hover:text-primary transition-colors">
                                    Ride Sharing
                                </Link>
                            </li>
                            <li>
                                <a href="#" className="hover:text-primary transition-colors">
                                    Ride Pods
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-primary transition-colors">
                                    Commute Planner
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-primary transition-colors">
                                    WhatsApp Bot
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-primary transition-colors">
                                    Mobile App
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Company & Founders */}
                    <div>
                        <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider text-foreground">Company</h3>
                        <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                            <li>
                                <a href="#" className="hover:text-primary transition-colors">About AVtech</a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-primary transition-colors">Careers</a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-primary transition-colors">Press</a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-primary transition-colors">Blog</a>
                            </li>
                        </ul>
                        <h4 className="font-semibold mb-3 text-sm text-foreground">Founders</h4>
                        <ul className="space-y-2">
                            {founders.map((f) => (
                                <li key={f.name} className="text-sm">
                                    <span className="font-medium text-foreground">{f.name}</span>
                                    <br />
                                    <span className="text-muted-foreground text-xs">{f.role}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider text-foreground">Support</h3>
                        <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                            <li className="flex items-center gap-2">
                                <HelpCircle className="h-4 w-4 shrink-0" />
                                <a href="#" className="hover:text-primary transition-colors">FAQ</a>
                            </li>
                            <li className="flex items-center gap-2">
                                <HelpCircle className="h-4 w-4 shrink-0" />
                                <a href="#" className="hover:text-primary transition-colors">Help Center</a>
                            </li>
                            <li className="flex items-center gap-2">
                                <AlertCircle className="h-4 w-4 shrink-0" />
                                <a href="#" className="hover:text-primary transition-colors">Report an Issue</a>
                            </li>
                        </ul>
                        <h4 className="font-semibold mb-3 text-sm text-foreground">Contact Us</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li className="flex items-center gap-2">
                                <Mail className="h-4 w-4 shrink-0" />
                                <a href="mailto:contact@avtech.com" className="hover:text-primary transition-colors">
                                    contact@avtech.com
                                </a>
                            </li>
                            <li className="flex items-center gap-2">
                                <Phone className="h-4 w-4 shrink-0" />
                                <a href="tel:+911800000000" className="hover:text-primary transition-colors">
                                    +91 1800-000-000
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider text-foreground">Legal</h3>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li className="flex items-center gap-2">
                                <FileText className="h-4 w-4 shrink-0" />
                                <Link to="/privacy-legal" className="hover:text-primary transition-colors">
                                    Privacy Policy
                                </Link>
                            </li>
                            <li className="flex items-center gap-2">
                                <FileText className="h-4 w-4 shrink-0" />
                                <Link to="/privacy-legal" className="hover:text-primary transition-colors">
                                    Terms of Service
                                </Link>
                            </li>
                            <li className="flex items-center gap-2">
                                <FileText className="h-4 w-4 shrink-0" />
                                <Link to="/privacy-legal" className="hover:text-primary transition-colors">
                                    Cookie Policy
                                </Link>
                            </li>
                            <li className="flex items-center gap-2">
                                <FileText className="h-4 w-4 shrink-0" />
                                <Link to="/privacy-legal" className="hover:text-primary transition-colors">
                                    Data Security
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                <Separator className="my-8" />

                <div className="flex flex-col items-center justify-between gap-3 text-sm text-muted-foreground sm:flex-row">
                    <p>© {year} AVtech. All rights reserved.</p>
                    <p>
                        Built with{' '}
                        <span className="text-primary" aria-label="love">♥</span>{' '}
                        using{' '}
                        <a
                            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-primary transition-colors font-medium"
                        >
                            caffeine.ai
                        </a>
                    </p>
                </div>
            </div>
        </footer>
    );
}
