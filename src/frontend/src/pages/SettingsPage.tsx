import { Settings, FileText, Lock, Bell, Globe } from 'lucide-react';

export default function SettingsPage() {
    const settingsSections = [
        {
            icon: Bell,
            title: 'Notifications',
            description: 'Manage your notification preferences'
        },
        {
            icon: Globe,
            title: 'Language & Region',
            description: 'Set your preferred language and region'
        }
    ];

    return (
        <div className="container py-8 md:py-12 pb-24 md:pb-12">
            <div className="mb-8">
                <h1 className="text-3xl md:text-4xl font-bold mb-2">Settings</h1>
                <p className="text-muted-foreground">Manage your app preferences and legal information.</p>
            </div>

            <div className="max-w-2xl space-y-6">
                <section className="rounded-lg border bg-card p-6">
                    <div className="flex items-center space-x-3 mb-4">
                        <Settings className="h-5 w-5 text-primary" />
                        <h2 className="text-xl font-semibold">App Settings</h2>
                    </div>
                    <div className="space-y-3">
                        {settingsSections.map((section) => {
                            const Icon = section.icon;
                            return (
                                <div
                                    key={section.title}
                                    className="flex items-center justify-between p-4 rounded-lg border bg-background hover:bg-muted/50 transition-colors cursor-pointer"
                                >
                                    <div className="flex items-center space-x-3">
                                        <Icon className="h-5 w-5 text-muted-foreground" />
                                        <div>
                                            <h3 className="font-medium">{section.title}</h3>
                                            <p className="text-sm text-muted-foreground">{section.description}</p>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </section>

                <section className="rounded-lg border bg-card p-6">
                    <div className="flex items-center space-x-3 mb-4">
                        <FileText className="h-5 w-5 text-primary" />
                        <h2 className="text-xl font-semibold">Legal & Privacy</h2>
                    </div>
                    <div className="space-y-3">
                        <div className="p-4 rounded-lg border bg-background">
                            <h3 className="font-medium mb-2">Terms of Service</h3>
                            <p className="text-sm text-muted-foreground">
                                By using Voyello, you agree to our terms of service. This includes guidelines for safe
                                carpooling, user conduct, and platform usage. Full terms will be available here.
                            </p>
                        </div>
                        <div className="p-4 rounded-lg border bg-background">
                            <h3 className="font-medium mb-2">Privacy Policy</h3>
                            <p className="text-sm text-muted-foreground">
                                We are committed to protecting your privacy. Your personal information, ride history,
                                and location data are handled securely. Full privacy policy details will be available
                                here.
                            </p>
                        </div>
                        <div className="p-4 rounded-lg border bg-background">
                            <div className="flex items-center space-x-2 mb-2">
                                <Lock className="h-4 w-4 text-primary" />
                                <h3 className="font-medium">Data Security</h3>
                            </div>
                            <p className="text-sm text-muted-foreground">
                                All data is stored securely on the Internet Computer blockchain. Your information is
                                encrypted and protected using industry-standard security practices.
                            </p>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}
