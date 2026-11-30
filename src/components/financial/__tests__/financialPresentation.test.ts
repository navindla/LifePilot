import {getAmountDisplay} from '../amountPresentation';
import {getBudgetProgressPresentation} from '../budgetProgress';
import {canDisplayVerifiedMerchant} from '../merchantPresentation';

describe('financial presentation helpers', () => {
  it('formats positive, negative, zero and large paise amounts once', () => {
    expect(getAmountDisplay(123456, true)).toContain('1,234.56');
    expect(getAmountDisplay(-123456, true)).toContain('1,234.56');
    expect(getAmountDisplay(-123456, true)).not.toContain('--');
    expect(getAmountDisplay(0, true)).toContain('0.00');
    expect(getAmountDisplay(999999999999, true)).toContain('999.99');
    expect(getAmountDisplay(123456, false)).toBe('••••••');
  });

  it('only permits merchant branding for confirmed associations', () => {
    expect(canDisplayVerifiedMerchant(true, 'confirmed')).toBe(true);
    expect(canDisplayVerifiedMerchant(true, 'pending')).toBe(false);
    expect(canDisplayVerifiedMerchant(true, 'rejected')).toBe(false);
    expect(canDisplayVerifiedMerchant(false, 'confirmed')).toBe(false);
  });

  it('keeps the actual percentage while clamping visual budget progress', () => {
    expect(getBudgetProgressPresentation(0)).toEqual({displayPercent: 0, visualPercent: 0});
    expect(getBudgetProgressPresentation(50)).toEqual({displayPercent: 50, visualPercent: 50});
    expect(getBudgetProgressPresentation(100)).toEqual({displayPercent: 100, visualPercent: 100});
    expect(getBudgetProgressPresentation(106.7)).toEqual({displayPercent: 106.7, visualPercent: 100});
    expect(getBudgetProgressPresentation(-20)).toEqual({displayPercent: -20, visualPercent: 0});
    expect(getBudgetProgressPresentation(Number.NaN)).toEqual({displayPercent: 0, visualPercent: 0});
    expect(getBudgetProgressPresentation(Number.POSITIVE_INFINITY)).toEqual({displayPercent: 0, visualPercent: 0});
  });
});
