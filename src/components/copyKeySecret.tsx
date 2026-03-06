import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { Button } from "./ui/button";

type Props = {
    apiKey: string;
    secretKey: string;
};

export default function CopyCredentials({ apiKey, secretKey }: Props) {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        const text = `api_key    : \`${apiKey}\`\nsecret_key : \`${secretKey}\``;
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    };

    return (
        <Button
            size="sm"
            variant="outline"
            className="cursor-pointer"
            onClick={handleCopy}
        >
            {copied ? (
                <Check className="h-4 w-4 text-green-500" />
            ) : (
                <Copy className="h-4 w-4" />
            )}
        </Button>
    );
}
