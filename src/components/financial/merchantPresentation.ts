import type {MerchantAssociationStatus} from '../../types/financial';

export function canDisplayVerifiedMerchant(
  verified: boolean,
  associationStatus: MerchantAssociationStatus,
): boolean {
  return verified && associationStatus === 'confirmed';
}
