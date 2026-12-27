import { createChat } from '@n8n/chat'
import '@n8n/chat/style.css'
import './chat.css'

export function openChat(webhookUrl, title) {
  createChat({
    webhookUrl,
    mode: 'window',
    showWelcomeScreen: false,
    loadPreviousSession: false,
    initialMessages: ['Salam! Sualınızı yazın.'],
    // Paket yalnız "en" açarını oxuyur, mətnlər Azərbaycan dilindədir.
    defaultLanguage: 'en',
    i18n: {
      en: {
        title,
        subtitle: '',
        footer: '',
        getStarted: 'Yeni söhbət',
        inputPlaceholder: 'Sualınızı yazın…',
        closeButtonTooltip: 'Çatı bağla',
        repostButton: 'Yenidən göndər',
        reuseButton: 'Yenidən istifadə et',
      },
    },
  })
}
