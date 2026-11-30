import {merchantById, merchants} from '../../constants/merchants';
import {resolveMerchant} from '../merchantResolver';

describe('merchant resolver', () => {
  it('resolves explicit IDs and rejects invalid IDs', () => {
    expect(resolveMerchant({merchantId: 'rapido'})?.id).toBe('rapido');
    expect(resolveMerchant({merchantId: 'not-a-merchant', name: 'Rapido'})).toBeUndefined();
  });

  it('normalizes names, whitespace and verified aliases', () => {
    expect(resolveMerchant({name: '  BIGBASKET  '})?.id).toBe('bigbasket');
    expect(resolveMerchant({name: 'Rapido   Auto'})?.id).toBe('rapido');
  });

  it('does not use substring matching', () => {
    expect(resolveMerchant({name: 'Not Rapido Store'})).toBeUndefined();
    expect(resolveMerchant({name: 'Unknown Shop'})).toBeUndefined();
  });

  it('keeps bundled identities local and complete', () => {
    expect(merchants).toHaveLength(6);
    expect([...merchantById.keys()]).toEqual(
      expect.arrayContaining(['airtel', 'bigbasket', 'flipkart-minutes', 'rapido', 'uber', 'zepto']),
    );
    expect(merchants.every(merchant => merchant.logo)).toBe(true);
  });
});
