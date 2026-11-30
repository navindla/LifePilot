import type {Merchant} from '../types/merchant';
export const merchants:readonly Merchant[]=[
{id:'rapido',displayName:'Rapido',category:'transportation',aliases:['rapido','rapido bike','rapido auto'],logo:require('../assets/merchants/logos/rapido.png')},
{id:'uber',displayName:'Uber',category:'transportation',aliases:['uber'],logo:require('../assets/merchants/logos/uber.webp')},
{id:'zepto',displayName:'Zepto',category:'groceries',aliases:['zepto'],logo:require('../assets/merchants/logos/zepto.png')},
{id:'bigbasket',displayName:'BigBasket',category:'groceries',aliases:['bigbasket','big basket'],logo:require('../assets/merchants/logos/bigbasket.jpg')},
{id:'flipkart-minutes',displayName:'Flipkart Minutes',category:'shopping',aliases:['flipkart minutes'],logo:require('../assets/merchants/logos/flipkart-minutes.png')},
{id:'airtel',displayName:'Airtel',category:'utilities',aliases:['airtel'],logo:require('../assets/merchants/logos/airtel.jpg')},
];
export const merchantById=new Map(merchants.map(merchant=>[merchant.id,merchant]));
