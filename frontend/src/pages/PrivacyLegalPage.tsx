import { Shield, FileText, Lock, Cookie, AlertTriangle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

const sections = [
    {
        id: 'privacy-policy',
        icon: Shield,
        title: 'Privacy Policy',
        description: 'How we collect, use, and protect your personal data',
        content: [
            {
                heading: 'Information We Collect',
                text: 'We collect information you provide directly to us, such as your name, email address, phone number, and location data when you use our ride-sharing services. We also collect usage data, device information, and ride history to improve our platform.'
            },
            {
                heading: 'How We Use Your Information',
                text: 'Your information is used to match you with ride partners, process payments, send notifications, improve our services, and ensure platform safety. We do not sell your personal data to third parties.'
            },
            {
                heading: 'Data Retention',
                text: 'We retain your personal data for as long as your account is active or as needed to provide services. You may request deletion of your data at any time by contacting our support team.'
            },
            {
                heading: 'Your Rights',
                text: 'You have the right to access, correct, or delete your personal information. You may also opt out of marketing communications at any time. Contact us at privacy@avtech.com to exercise these rights.'
            }
        ]
    },
    {
        id: 'terms-of-service',
        icon: FileText,
        title: 'Terms of Service',
        description: 'Rules and guidelines for using the Voyello platform',
        content: [
            {
                heading: 'Acceptance of Terms',
                text: 'By accessing or using Voyello, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using the platform.'
            },
            {
                heading: 'User Conduct',
                text: 'Users must behave respectfully and lawfully on the platform. Harassment, fraud, misrepresentation, or any illegal activity is strictly prohibited and may result in immediate account termination.'
            },
            {
                heading: 'Ride Sharing Rules',
                text: 'Drivers must hold a valid driving license and maintain their vehicle in a roadworthy condition. Riders must be punctual and respectful of the driver\'s vehicle. Both parties agree to honor confirmed ride bookings.'
            },
            {
                heading: 'Limitation of Liability',
                text: 'AVtech and Voyello act as a platform connecting drivers and riders. We are not responsible for the actions of users, accidents, or disputes arising from ride-sharing arrangements. Users participate at their own risk.'
            }
        ]
    },
    {
        id: 'data-security',
        icon: Lock,
        title: 'Data Security',
        description: 'How we keep your data safe and secure',
        content: [
            {
                heading: 'Blockchain Storage',
                text: 'All user data is stored securely on the Internet Computer blockchain, providing tamper-proof and decentralized data storage. This ensures your information cannot be altered or accessed without authorization.'
            },
            {
                heading: 'Encryption',
                text: 'All data transmitted between your device and our servers is encrypted using industry-standard TLS/SSL protocols. Sensitive information such as payment details is additionally encrypted at rest.'
            },
            {
                heading: 'Access Controls',
                text: 'We implement strict access controls to ensure only authorized personnel can access user data. All access is logged and audited regularly. We conduct periodic security assessments and penetration testing.'
            },
            {
                heading: 'Incident Response',
                text: 'In the event of a data breach, we will notify affected users within 72 hours as required by applicable data protection laws. We maintain a dedicated security team to respond to incidents promptly.'
            }
        ]
    },
    {
        id: 'cookie-policy',
        icon: Cookie,
        title: 'Cookie Policy',
        description: 'How we use cookies and similar tracking technologies',
        content: [
            {
                heading: 'What Are Cookies',
                text: 'Cookies are small text files stored on your device when you visit our website. They help us remember your preferences, keep you logged in, and understand how you use our platform.'
            },
            {
                heading: 'Types of Cookies We Use',
                text: 'We use essential cookies (required for the platform to function), analytics cookies (to understand usage patterns), and preference cookies (to remember your settings such as theme and language).'
            },
            {
                heading: 'Managing Cookies',
                text: 'You can control and delete cookies through your browser settings. Note that disabling certain cookies may affect the functionality of the Voyello platform. Essential cookies cannot be disabled.'
            },
            {
                heading: 'Third-Party Cookies',
                text: 'We may use third-party analytics services that set their own cookies. These are governed by the respective third-party privacy policies. We do not allow third-party advertising cookies on our platform.'
            }
        ]
    },
    {
        id: 'legal-disclaimers',
        icon: AlertTriangle,
        title: 'Legal Disclaimers',
        description: 'Important legal notices and disclaimers',
        content: [
            {
                heading: 'Platform Role',
                text: 'Voyello by AVtech is a technology platform that facilitates connections between drivers and riders. We are not a transportation company and do not provide transportation services directly. All rides are arranged between independent users.'
            },
            {
                heading: 'No Warranty',
                text: 'The Voyello platform is provided "as is" without any warranties, express or implied. We do not guarantee uninterrupted service, accuracy of information, or fitness for a particular purpose.'
            },
            {
                heading: 'Governing Law',
                text: 'These terms are governed by the laws of India. Any disputes arising from the use of Voyello shall be subject to the exclusive jurisdiction of the courts in India.'
            },
            {
                heading: 'Changes to Policies',
                text: 'AVtech reserves the right to modify these policies at any time. Users will be notified of significant changes via email or in-app notification. Continued use of the platform after changes constitutes acceptance of the updated policies.'
            }
        ]
    }
];

export default function PrivacyLegalPage() {
    return (
        <div className="container py-8 md:py-12 pb-24 md:pb-12">
            <div className="mb-10 text-center">
                <h1 className="text-3xl md:text-4xl font-bold mb-3">Privacy &amp; Legal</h1>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                    At AVtech and Voyello, we are committed to transparency. Please read our policies carefully to understand how we handle your data and what governs your use of our platform.
                </p>
                <p className="text-xs text-muted-foreground mt-2">Last updated: February 2026</p>
            </div>

            {/* Quick Navigation */}
            <div className="flex flex-wrap gap-2 justify-center mb-10">
                {sections.map((section) => (
                    <a
                        key={section.id}
                        href={`#${section.id}`}
                        className="text-sm px-4 py-1.5 rounded-full border bg-muted/40 hover:bg-primary/10 hover:text-primary hover:border-primary transition-colors"
                    >
                        {section.title}
                    </a>
                ))}
            </div>

            <div className="max-w-4xl mx-auto space-y-8">
                {sections.map((section, idx) => {
                    const Icon = section.icon;
                    return (
                        <Card key={section.id} id={section.id} className="scroll-mt-20">
                            <CardHeader>
                                <div className="flex items-center gap-3">
                                    <div className="p-2 rounded-lg bg-primary/10">
                                        <Icon className="h-5 w-5 text-primary" />
                                    </div>
                                    <div>
                                        <CardTitle className="text-xl">{section.title}</CardTitle>
                                        <CardDescription>{section.description}</CardDescription>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {section.content.map((item, i) => (
                                    <div key={item.heading}>
                                        {i > 0 && <Separator className="mb-4" />}
                                        <h3 className="font-semibold text-sm mb-1">{item.heading}</h3>
                                        <p className="text-sm text-muted-foreground leading-relaxed">{item.text}</p>
                                    </div>
                                ))}
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            <div className="mt-12 text-center text-sm text-muted-foreground">
                <p>
                    Questions about our policies?{' '}
                    <a href="mailto:legal@avtech.com" className="text-primary hover:underline">
                        Contact our legal team
                    </a>
                </p>
            </div>
        </div>
    );
}
