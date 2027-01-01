import { Capacitor } from '@capacitor/core';
import { Share } from '@capacitor/share';

export const APP_SHARE_TITLE = 'সিতেশ দাশ ডায়েরি';
export const APP_SHARE_TEXT =
  'সিতেশ দাশের ৩২০টি গানের সম্পূর্ণ অফলাইন অ্যান্ড্রয়েড অ্যাপ! ডাউনলোড করতে নিচের লিংকে ক্লিক করুন:';
export const APP_DOWNLOAD_URL =
  'https://github.com/apudash816-pixel/sitesh-das-diary/releases/download/v1.0.0/Sitesh-Das-Diary.apk';

export type ShareResult = 'shared' | 'copied' | 'cancelled' | 'failed';

export interface SharePayload {
  title: string;
  text: string;
  url?: string;
  dialogTitle?: string;
}

function isUserCancelError(error: unknown): boolean {
  if (!error) return false;
  if (error instanceof Error) {
    if (error.name === 'AbortError') return true;
    const msg = error.message.toLowerCase();
    return msg.includes('cancel') || msg.includes('dismiss');
  }
  if (typeof error === 'string') {
    const msg = error.toLowerCase();
    return msg.includes('cancel') || msg.includes('dismiss');
  }
  return false;
}

export async function copyTextSafe(text: string): Promise<boolean> {
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall back to execCommand below
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export async function shareContent(payload: SharePayload): Promise<ShareResult> {
  const { title, text, url, dialogTitle } = payload;

  // 1. Native Android/iOS share sheet via @capacitor/share
  if (Capacitor.isNativePlatform()) {
    try {
      await Share.share({
        title,
        text,
        url,
        dialogTitle: dialogTitle ?? title,
      });
      return 'shared';
    } catch (error) {
      if (isUserCancelError(error)) {
        return 'cancelled';
      }
    }
  }

  // 2. Web Share API fallback for browsers
  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share({
        title,
        text,
        ...(url ? { url } : {}),
      });
      return 'shared';
    } catch (error) {
      if (isUserCancelError(error)) {
        return 'cancelled';
      }
    }
  }

  // 3. Clipboard copy fallback when sharing is unavailable
  const fallbackText =
    url && !text.includes(url) ? `${text}\n${url}` : text;
  const ok = await copyTextSafe(fallbackText);
  return ok ? 'copied' : 'failed';
}

export function shareApp(): Promise<ShareResult> {
  return shareContent({
    title: APP_SHARE_TITLE,
    text: APP_SHARE_TEXT,
    url: APP_DOWNLOAD_URL,
    dialogTitle: 'অ্যাপ শেয়ার করুন',
  });
}
