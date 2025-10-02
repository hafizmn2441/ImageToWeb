import { Button } from "@/components/ui/button";

interface LanguageSelectorProps {
  onSelect?: (lang: string) => void;
}

export default function LanguageSelector({ onSelect }: LanguageSelectorProps) {
  const languages = [
    { code: 'en', flag: '🇬🇧', label: 'English' },
    { code: 'ms', flag: '🇲🇾', label: 'Malay' },
    { code: 'zh', flag: '🇨🇳', label: 'Chinese' },
  ];

  return (
    <div className="flex gap-4 justify-center">
      {languages.map((lang) => (
        <Button
          key={lang.code}
          size="icon"
          variant="outline"
          className="h-16 w-16 rounded-full text-4xl hover-elevate active-elevate-2"
          onClick={() => {
            console.log(`Language selected: ${lang.code}`);
            onSelect?.(lang.code);
          }}
          data-testid={`button-language-${lang.code}`}
        >
          {lang.flag}
        </Button>
      ))}
    </div>
  );
}
