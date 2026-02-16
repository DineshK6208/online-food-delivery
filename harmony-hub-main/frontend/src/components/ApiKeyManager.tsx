import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Key, Copy, Trash2, Plus, Shield, Eye, EyeOff } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { useApiKeys, type ApiKey } from "@/hooks/useApiKeys";

function maskKey(key: string) {
    if (key.length <= 16) return key;
    return key.slice(0, 12) + "••••••••••••" + key.slice(-4);
}

function formatDate(iso: string) {
    return new Date(iso).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
}

const ApiKeyManager = () => {
    const { keys, generateKey, revokeKey } = useApiKeys();
    const [name, setName] = useState("");
    const [revealedKeys, setRevealedKeys] = useState<Set<string>>(new Set());

    const handleGenerate = async () => {
        const trimmed = name.trim();
        if (!trimmed) {
            toast.error("Please enter a name for the API key");
            return;
        }
        try {
            const newKey = await generateKey(trimmed);
            setName("");
            setRevealedKeys((prev) => new Set(prev).add(newKey.id));
            toast.success("API key generated!", {
                description: "Your new key is ready to use. Make sure to copy it!",
            });
        } catch {
            toast.error("Failed to generate API key");
        }
    };

    const handleCopy = async (key: string) => {
        try {
            await navigator.clipboard.writeText(key);
            toast.success("Copied to clipboard!");
        } catch {
            toast.error("Failed to copy. Please select and copy manually.");
        }
    };

    const toggleReveal = (id: string) => {
        setRevealedKeys((prev) => {
            const next = new Set(prev);
            if (next.has(id)) next.delete(id);
            else next.add(id);
            return next;
        });
    };

    const handleRevoke = async (apiKey: ApiKey) => {
        try {
            await revokeKey(apiKey.id);
            setRevealedKeys((prev) => {
                const next = new Set(prev);
                next.delete(apiKey.id);
                return next;
            });
            toast.success("API key revoked", {
                description: `"${apiKey.name}" has been permanently deleted.`,
            });
        } catch {
            toast.error("Failed to revoke API key");
        }
    };

    return (
        <div className="space-y-6">
            {/* Generate New Key */}
            <Card className="border border-border/50 bg-card/80 backdrop-blur-sm shadow-card">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 font-heading text-lg">
                        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                            <Plus className="w-4 h-4 text-primary" />
                        </div>
                        Generate New Key
                    </CardTitle>
                    <CardDescription>
                        Create a new API key to authenticate your requests.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex gap-3">
                        <Input
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Key name (e.g. Production, Testing)"
                            className="flex-1"
                            onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
                            id="api-key-name-input"
                        />
                        <Button onClick={handleGenerate} className="shrink-0 gap-2" id="generate-key-btn">
                            <Key className="w-4 h-4" />
                            Generate
                        </Button>
                    </div>
                </CardContent>
            </Card>

            {/* Key List */}
            {keys.length === 0 ? (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                >
                    <Card className="border border-dashed border-border bg-card/50">
                        <CardContent className="flex flex-col items-center justify-center py-16 text-center">
                            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                                <Shield className="w-8 h-8 text-primary" />
                            </div>
                            <h3 className="font-heading font-semibold text-foreground text-lg">
                                No API keys yet
                            </h3>
                            <p className="mt-1 text-sm text-muted-foreground max-w-sm">
                                Generate your first API key above to start authenticating requests
                                to the QuickBite API.
                            </p>
                        </CardContent>
                    </Card>
                </motion.div>
            ) : (
                <div className="space-y-3">
                    <AnimatePresence mode="popLayout">
                        {keys.map((apiKey, i) => {
                            const isRevealed = revealedKeys.has(apiKey.id);
                            return (
                                <motion.div
                                    key={apiKey.id}
                                    layout
                                    initial={{ opacity: 0, y: 16, scale: 0.97 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, x: -40, scale: 0.95 }}
                                    transition={{ duration: 0.3, delay: i * 0.04 }}
                                >
                                    <Card className="border border-border/50 bg-card/80 backdrop-blur-sm shadow-card hover:shadow-card-hover transition-shadow group">
                                        <CardContent className="p-4 sm:p-5">
                                            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                                                {/* Info */}
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex items-center gap-2 mb-1.5">
                                                        <div className="w-6 h-6 rounded-md bg-secondary/15 flex items-center justify-center">
                                                            <Key className="w-3.5 h-3.5 text-secondary" />
                                                        </div>
                                                        <span className="font-heading font-semibold text-sm text-foreground truncate">
                                                            {apiKey.name}
                                                        </span>
                                                    </div>
                                                    <div className="font-mono text-xs text-muted-foreground bg-muted rounded-md px-3 py-2 truncate">
                                                        {isRevealed ? apiKey.key : maskKey(apiKey.key)}
                                                    </div>
                                                    <p className="mt-1.5 text-[11px] text-muted-foreground">
                                                        Created {formatDate(apiKey.createdAt)}
                                                    </p>
                                                </div>

                                                {/* Actions */}
                                                <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                                                    <Button
                                                        variant="outline"
                                                        size="icon"
                                                        className="h-8 w-8"
                                                        onClick={() => toggleReveal(apiKey.id)}
                                                        title={isRevealed ? "Hide key" : "Reveal key"}
                                                        id={`toggle-reveal-${apiKey.id}`}
                                                    >
                                                        {isRevealed ? (
                                                            <EyeOff className="w-3.5 h-3.5" />
                                                        ) : (
                                                            <Eye className="w-3.5 h-3.5" />
                                                        )}
                                                    </Button>
                                                    <Button
                                                        variant="outline"
                                                        size="icon"
                                                        className="h-8 w-8"
                                                        onClick={() => handleCopy(apiKey.key)}
                                                        title="Copy key"
                                                        id={`copy-key-${apiKey.id}`}
                                                    >
                                                        <Copy className="w-3.5 h-3.5" />
                                                    </Button>
                                                    <Button
                                                        variant="outline"
                                                        size="icon"
                                                        className="h-8 w-8 text-destructive hover:bg-destructive hover:text-destructive-foreground"
                                                        onClick={() => handleRevoke(apiKey)}
                                                        title="Revoke key"
                                                        id={`revoke-key-${apiKey.id}`}
                                                    >
                                                        <Trash2 className="w-3.5 h-3.5" />
                                                    </Button>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>
                </div>
            )}
        </div>
    );
};

export default ApiKeyManager;
