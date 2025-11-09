interface ShareData {
  title: string;
  text: string;
  url?: string;
}

// Use custom domain for sharing
const getShareUrl = () => {
  // Always use vocab112.com for sharing, even if accessed via manus subdomain
  return 'https://vocab112.com';
};

export const shareToTwitter = (data: ShareData) => {
  const text = encodeURIComponent(`${data.text}\n\n${data.url || getShareUrl()}`);
  window.open(`https://twitter.com/intent/tweet?text=${text}`, '_blank', 'width=550,height=420');
};

export const shareToFacebook = (url?: string) => {
  const shareUrl = encodeURIComponent(url || getShareUrl());
  window.open(`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`, '_blank', 'width=550,height=420');
};

export const shareToWhatsApp = (data: ShareData) => {
  const text = encodeURIComponent(`${data.text}\n\n${data.url || getShareUrl()}`);
  window.open(`https://wa.me/?text=${text}`, '_blank');
};

export const shareToLinkedIn = (url?: string) => {
  const shareUrl = encodeURIComponent(url || getShareUrl());
  window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`, '_blank', 'width=550,height=420');
};

export const copyToClipboard = async (text: string): Promise<boolean> => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (err) {
    // Fallback for older browsers
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    document.body.appendChild(textArea);
    textArea.select();
    try {
      document.execCommand('copy');
      document.body.removeChild(textArea);
      return true;
    } catch (e) {
      document.body.removeChild(textArea);
      return false;
    }
  }
};

export const generateAchievementShareText = (achievement: {
  title: string;
  description: string;
  icon: string;
}) => {
  return `🎉 Acabei de desbloquear "${achievement.title}" no Vocab112!\n\n${achievement.icon} ${achievement.description}\n\nAprenda inglês em 112 dias! 🚀`;
};

export const generateProgressShareText = (progress: {
  completedLessons: number;
  totalWordsLearned: number;
  streak: number;
}) => {
  const percentage = Math.round((progress.completedLessons / 112) * 100);
  return `📚 Meu progresso no Vocab112:\n\n✅ ${progress.completedLessons}/112 lições completadas (${percentage}%)\n📖 ${progress.totalWordsLearned} palavras aprendidas\n🔥 ${progress.streak} dias de sequência\n\nAprenda inglês em 112 dias! 🚀`;
};

export const generateMilestoneShareText = (milestone: string, value: number) => {
  const milestones: Record<string, string> = {
    'first-lesson': '🎯 Completei minha primeira lição no Vocab112!',
    'first-week': '📅 Completei minha primeira semana no Vocab112!',
    '500-words': '📚 Aprendi 500 palavras em inglês no Vocab112!',
    'first-month': '🎉 Completei meu primeiro mês no Vocab112!',
    '1000-words': '🏆 Aprendi 1000 palavras em inglês no Vocab112!',
    'halfway': '⭐ Cheguei na metade do curso Vocab112!',
    '2000-words': '💎 Aprendi 2000 palavras em inglês no Vocab112!',
    'complete': '🎓 Completei o curso Vocab112! 112 dias de dedicação!',
  };

  return `${milestones[milestone] || '🎉 Nova conquista no Vocab112!'}\n\nAprenda inglês em 112 dias! 🚀`;
};

// Native Web Share API (for mobile)
export const nativeShare = async (data: ShareData): Promise<boolean> => {
  if (navigator.share) {
    try {
      await navigator.share({
        title: data.title,
        text: data.text,
        url: data.url || getShareUrl(),
      });
      return true;
    } catch (err) {
      // User cancelled or error occurred
      return false;
    }
  }
  return false;
};
