import { IframeMessage } from '@/entities/user/model';

export function sendPostMessage(message: IframeMessage): void {
  if (window.parent) {
    console.log('message to backoffice', message);
    window.parent.postMessage(JSON.stringify(message), '*');
  }
}
