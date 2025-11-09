import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Share2, Twitter, Facebook, Linkedin, MessageCircle, Link as LinkIcon } from 'lucide-react';
import { toast } from 'sonner';
import {
  shareToTwitter,
  shareToFacebook,
  shareToWhatsApp,
  shareToLinkedIn,
  copyToClipboard,
  nativeShare,
} from '@/lib/shareUtils';

interface ShareButtonProps {
  title: string;
  text: string;
  url?: string;
  variant?: 'default' | 'outline' | 'ghost';
  size?: 'default' | 'sm' | 'lg' | 'icon';
  showLabel?: boolean;
}

export default function ShareButton({
  title,
  text,
  url,
  variant = 'outline',
  size = 'default',
  showLabel = true,
}: ShareButtonProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleNativeShare = async () => {
    const success = await nativeShare({ title, text, url });
    if (success) {
      toast.success('Compartilhado com sucesso!');
      setIsOpen(false);
    }
  };

  const handleCopyLink = async () => {
    const linkText = `${text}\n\n${url || window.location.origin}`;
    const success = await copyToClipboard(linkText);
    if (success) {
      toast.success('Link copiado!');
      setIsOpen(false);
    } else {
      toast.error('Erro ao copiar link');
    }
  };

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        <Button variant={variant} size={size}>
          <Share2 className="w-4 h-4" />
          {showLabel && size !== 'icon' && <span className="ml-2">Compartilhar</span>}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        {/* Native share (mobile) */}
        {'share' in navigator && (
          <DropdownMenuItem onClick={handleNativeShare}>
            <Share2 className="w-4 h-4 mr-2" />
            Compartilhar
          </DropdownMenuItem>
        )}

        {/* Twitter */}
        <DropdownMenuItem
          onClick={() => {
            shareToTwitter({ title, text, url });
            setIsOpen(false);
          }}
        >
          <Twitter className="w-4 h-4 mr-2" />
          Twitter
        </DropdownMenuItem>

        {/* Facebook */}
        <DropdownMenuItem
          onClick={() => {
            shareToFacebook(url);
            setIsOpen(false);
          }}
        >
          <Facebook className="w-4 h-4 mr-2" />
          Facebook
        </DropdownMenuItem>

        {/* WhatsApp */}
        <DropdownMenuItem
          onClick={() => {
            shareToWhatsApp({ title, text, url });
            setIsOpen(false);
          }}
        >
          <MessageCircle className="w-4 h-4 mr-2" />
          WhatsApp
        </DropdownMenuItem>

        {/* LinkedIn */}
        <DropdownMenuItem
          onClick={() => {
            shareToLinkedIn(url);
            setIsOpen(false);
          }}
        >
          <Linkedin className="w-4 h-4 mr-2" />
          LinkedIn
        </DropdownMenuItem>

        {/* Copy Link */}
        <DropdownMenuItem onClick={handleCopyLink}>
          <LinkIcon className="w-4 h-4 mr-2" />
          Copiar Link
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
