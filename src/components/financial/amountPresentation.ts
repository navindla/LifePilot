import {formatINR} from '../../utils/formatCurrency';

export function getAmountDisplay(paise: number, visible: boolean): string {
  return visible ? formatINR(paise) : '••••••';
}
