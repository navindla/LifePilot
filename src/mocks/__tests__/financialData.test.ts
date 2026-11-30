import {merchantById} from '../../constants/merchants';
import {merchantPresentationExamples, summary, transactions} from '../financialData';

describe('financial mock data', () => {
  it('preserves the baseline financial totals', () => {
    expect(summary).toEqual({income: 8500000, expense: 232900, surplus: 8267100});
  });

  it('uses integer paise and valid supplied merchant IDs', () => {
    for (const transaction of transactions) {
      expect(Number.isInteger(transaction.amountPaise)).toBe(true);
      if (transaction.merchantId) {
        expect(merchantById.has(transaction.merchantId)).toBe(true);
      }
      if (transaction.suggestedMerchantId) {
        expect(merchantById.has(transaction.suggestedMerchantId)).toBe(true);
      }
    }
  });

  it('keeps the Rapido captain payment unverified and distinct from examples', () => {
    const pendingPayment = transactions.find(item => item.id === 'txn-rapido-upi');
    expect(pendingPayment).toMatchObject({merchant: 'R. Kumar', verified: false, suggestedMerchantId: 'rapido', merchantAssociationStatus: 'pending'});
    expect(pendingPayment).not.toHaveProperty('merchantId');
    expect(merchantPresentationExamples.map(item => item.associationStatus)).toEqual(expect.arrayContaining(['confirmed', 'pending', 'rejected']));
  });
});
