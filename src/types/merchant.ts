import type {ImageSourcePropType} from 'react-native';
export type MerchantCategory='transportation'|'groceries'|'shopping'|'subscriptions'|'utilities'|'other';
export type Merchant={id:string;displayName:string;category:MerchantCategory;aliases:readonly string[];logo?:ImageSourcePropType;brandBackground?:string};
