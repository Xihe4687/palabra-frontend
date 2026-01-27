import { ref } from 'vue';
declare const block: readonly ["top", "bottom"];
declare const inline: readonly ["start", "end", "left", "right"];
type Tblock = typeof block[number];
type Tinline = typeof inline[number];
type Anchor = Tblock | Tinline | 'center' | 'center center' | `${Tblock} ${Tinline | 'center'}` | `${Tinline} ${Tblock | 'center'}`;


export interface PromptParams {
  isActive: boolean;

  message: string;

  color: string;

  timeout: number;

  location: Anchor;
}

const promptList = ref([] as PromptParams[]);

export function promptMessage(payload: {
  message: string,
  color?: string,
  timeout?: number,
  location?: Anchor,
}) {
  const { message, color, timeout, location } = payload;
  const params = {
    isActive: true,
    message: message,
    color: color || 'info',
    timeout: timeout || 3000,
    location: location || 'top center',
  }

  promptList.value.push(params);
}

export function closePrompt(index: number) {
  promptList.value[index]!.isActive = false;
  const actived = promptList.value.find((x) => x.isActive);
  if (!actived) {
    promptList.value.splice(0, promptList.value.length);
  }
}

export default promptList;
