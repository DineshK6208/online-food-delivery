import { motion } from "framer-motion";
import { Key, ArrowLeft, Code, Lock } from "lucide-react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import ApiKeyManager from "@/components/ApiKeyManager";

const ApiKeys = () => {
    return (
        <div className="pb-20 md:pb-8">
            {/* Hero Header */}
            <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-secondary/10">
                <div className="absolute inset-0 opacity-30">
                    <div className="absolute top-10 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl" />
                    <div className="absolute bottom-10 right-10 w-72 h-72 bg-secondary/20 rounded-full blur-3xl" />
                </div>
                <div className="relative container py-12 md:py-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <Link
                            to="/"
                            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            Back to Home
                        </Link>
                        <div className="flex items-center gap-3 mb-3">
                            <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center shadow-elevated">
                                <Key className="w-6 h-6 text-primary-foreground" />
                            </div>
                            <h1 className="font-heading text-3xl md:text-4xl font-extrabold text-foreground">
                                API Keys
                            </h1>
                        </div>
                        <p className="text-muted-foreground text-lg max-w-xl">
                            Manage your API keys to authenticate requests to the QuickBite
                            platform.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Content */}
            <section className="container mt-8">
                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Main — Key Manager */}
                    <div className="lg:col-span-2">
                        <ApiKeyManager />
                    </div>

                    {/* Sidebar — Usage Guide */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="space-y-4"
                    >
                        <Card className="border border-border/50 bg-card/80 backdrop-blur-sm shadow-card">
                            <CardContent className="p-5 space-y-4">
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-lg bg-secondary/15 flex items-center justify-center">
                                        <Code className="w-4 h-4 text-secondary" />
                                    </div>
                                    <h3 className="font-heading font-semibold text-foreground">
                                        Quick Start
                                    </h3>
                                </div>
                                <p className="text-sm text-muted-foreground">
                                    Include your API key in the <code className="text-xs bg-muted px-1.5 py-0.5 rounded font-mono">Authorization</code> header of every request:
                                </p>
                                <div className="bg-muted rounded-lg p-3 font-mono text-xs text-foreground leading-relaxed overflow-x-auto">
                                    <span className="text-primary">GET</span>{" "}
                                    /api/v1/restaurants
                                    <br />
                                    <span className="text-muted-foreground">Authorization:</span>{" "}
                                    <span className="text-secondary">Bearer qb_live_xxxx</span>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="border border-border/50 bg-card/80 backdrop-blur-sm shadow-card">
                            <CardContent className="p-5 space-y-4">
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-lg bg-accent/15 flex items-center justify-center">
                                        <Lock className="w-4 h-4 text-accent" />
                                    </div>
                                    <h3 className="font-heading font-semibold text-foreground">
                                        Security Tips
                                    </h3>
                                </div>
                                <ul className="text-sm text-muted-foreground space-y-2 list-disc list-inside">
                                    <li>Never share your API keys publicly</li>
                                    <li>Use separate keys for development and production</li>
                                    <li>Revoke unused keys immediately</li>
                                    <li>Rotate keys periodically for best security</li>
                                </ul>
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default ApiKeys;
