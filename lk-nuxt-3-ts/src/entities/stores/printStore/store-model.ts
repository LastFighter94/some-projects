import type { UserInfo } from '~/entities/user/model';
import type { Act, Subscription } from '~/entities/subscription/model';

export interface IPrintState {
  type: string | null;
  subscription: Subscription | null;
  client: UserInfo | null;
  act: Act | null;
  contract: null | {
    city: string | null;
  };
  company: unknown | null;
}
