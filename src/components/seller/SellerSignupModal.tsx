import React, { useState } from 'react';
import { Seller, Address } from '../../types';
import { api } from '../../lib/api';
import { AccountLocationPicker } from '../AccountLocationPicker';
import { OAuthProviderButtons } from '../OAuthProviderButtons';
import { X, Store, Send, MapPin, Lock, Eye, EyeOff, User, Mail, Phone, Image, Sparkles } from 'lucide-react';
import { useLocale } from '../../lib/i18n';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { useEscapeKey } from '../../hooks/useEscapeKey';

interface SellerSignupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRegisterSeller: (sellerData: Partial<Seller> & {
    Username?: string;
    Business_Registration_Number: string;
    Payout_Method: 'bkash' | 'bank';
    Payout_Account: string;
    Identity_Document: string;
    Identity_Document_File_Name: string;
  }) => Promise<Seller>;
  onSuccessRegistered: (newSeller: Seller, message?: string) => void;
}

export const SellerSignupModal: React.FC<SellerSignupModalProps> = ({
  isOpen,
  onClose,
  onRegisterSeller,
  onSuccessRegistered,
}) => {
  const { t } = useLocale();
  useEscapeKey(onClose, isOpen);
  const dialogRef = useFocusTrap<HTMLDivElement>(isOpen);
  const [username, setUsername] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [oauthProvider, setOAuthProvider] = useState<'google' | 'facebook' | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [number, setNumber] = useState('');
  const [hasSelectedLocation, setHasSelectedLocation] = useState(false);
  const [logo, setLogo] = useState('');
  const [description, setDescription] = useState('');
  const [address, setAddress] = useState<Address>({
    Street: '',
    House_Name: '',
    City: '',
    Postal_Code: '',
    Additional_Info: '',
  });
  const [businessRegistrationNumber, setBusinessRegistrationNumber] = useState('');
  const [payoutMethod, setPayoutMethod] = useState<'bkash' | 'bank' | ''>('');
  const [payoutAccount, setPayoutAccount] = useState('');
  const [identityDocument, setIdentityDocument] = useState('');
  const [identityDocumentFileName, setIdentityDocumentFileName] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGeneratingDescription, setIsGeneratingDescription] = useState(false);
  const [descriptionError, setDescriptionError] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  React.useEffect(() => {
    if (!isOpen) return;
    let isCurrent = true;
    void api.getOAuthRegistration().then((registration) => {
      if (!isCurrent || registration?.role !== 'seller') return;
      setOAuthProvider(registration.provider);
      setEmail(registration.email);
      setName(registration.name);
      setUsername(registration.email.split('@')[0].replace(/[^a-z0-9]/gi, '').toLowerCase());
    }).catch(() => {});
    return () => { isCurrent = false; };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleIdentityDocumentChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024 || !['application/pdf', 'image/jpeg', 'image/png'].includes(file.type)) {
      setError('ID document must be a PDF, JPG, or PNG no larger than 5 MB.');
      event.target.value = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setIdentityDocument(reader.result);
        setIdentityDocumentFileName(file.name);
        setError(null);
      }
    };
    reader.onerror = () => setError('Could not read the ID document. Please try another file.');
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || (!oauthProvider && !password.trim()) || !number.trim() || !hasSelectedLocation || !address.Street.trim() || !address.City.trim()) {
      setError('Complete the required fields, enter a phone number, and use current location or select a point on the map.');
      return;
    }
    if (!payoutMethod || payoutAccount.trim().length < 6 || !identityDocument) {
      setError('Choose a payout method, enter its account, and upload your government ID.');
      return;
    }

    setError(null);
    setIsSubmitting(true);
    try {
      const finalUsername = (username.trim() || name.replace(/[^a-z0-9]/gi, '').toLowerCase() || email.split('@')[0]).toLowerCase();
      const newSeller = await onRegisterSeller({
        Username: finalUsername,
        Name: name.trim(),
        Email: email.trim(),
        Password: password.trim(),
        Number: number.trim(),
        Logo: logo.trim(),
        Description: description.trim(),
        Address: address,
        Business_Registration_Number: businessRegistrationNumber.trim(),
        Payout_Method: payoutMethod,
        Payout_Account: payoutAccount.trim(),
        Identity_Document: identityDocument,
        Identity_Document_File_Name: identityDocumentFileName,
      });

      onSuccessRegistered(
        newSeller,
        oauthProvider ? 'Your seller application is pending review. Use the same Google or Facebook account to sign in.' : undefined,
      );
      onClose();
    } catch (err: any) {
      setError(err.message || 'Failed to submit seller application');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGenerateDescription = async () => {
    if (!name.trim()) {
      setDescriptionError('Enter your business name first.');
      return;
    }

    setIsGeneratingDescription(true);
    setDescriptionError(null);
    try {
      const result = await api.generateAIDescription({ kind: 'shop', shopName: name.trim() });
      setDescription(result.description);
    } catch (err: any) {
      setDescriptionError(err.message || 'Could not generate a description. Please try again.');
    } finally {
      setIsGeneratingDescription(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto duration-200">
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="seller-registration-title"
        tabIndex={-1}
        className="bg-white dark:bg-[#12161D] w-full max-w-2xl rounded-3xl shadow-2xl border border-brand-100 dark:border-brand-500/20 overflow-hidden max-h-[90vh] flex flex-col my-6"
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-brand-100 dark:border-surface-800/80 bg-success-50/50 dark:bg-success-950/20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-success-500 to-teal-600 text-white flex items-center justify-center shadow-lg shadow-success-500/30">
              <Store className="w-5 h-5" />
            </div>
            <div>
              <h2 id="seller-registration-title" className="font-bold text-surface-900 dark:text-white text-base">
                {t('applyMerchantPartner')}
              </h2>
              <p className="text-xs text-surface-500 dark:text-surface-400">{t('joinVerifiedMerchantNetwork')}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            type="button"
            aria-label={t('close')}
            title={t('close')}
            className="p-2 rounded-full text-surface-400 hover:text-surface-700 dark:hover:text-surface-200 hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4 flex-1 text-xs">
          <div className="p-3 bg-warning-500/10 border border-warning-500/20 text-warning-700 dark:text-warning-300 rounded-2xl">
            💡 <strong>{t('approvalPolicyTitle')}:</strong> {t('applicationsRegisteredNotice')}
          </div>

          {error && (
            <div className="p-3 bg-danger-50 dark:bg-danger-950/40 border border-danger-200 dark:border-danger-900/60 text-danger-700 dark:text-danger-300 rounded-2xl">
              {error}
            </div>
          )}

          {oauthProvider ? (
            <p className="rounded-xl border border-success-200 bg-success-50 p-3 text-success-800 dark:border-success-900 dark:bg-success-950/30 dark:text-success-200">
              {oauthProvider === 'google' ? 'Google' : 'Facebook'} verified your email. Complete the seller application below; approval is still required before your store goes live.
            </p>
          ) : (
            <OAuthProviderButtons role="seller" mode="sign up" />
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="seller-signup-username" className="block text-surface-700 dark:text-surface-300 font-semibold mb-1">{t('username')} *</label>
              <div className="relative">
                <input id="seller-signup-username"
                  type="text"
                  required
                  placeholder="e.g. apex_audio"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full p-2.5 pl-8 bg-surface-50 dark:bg-[#181F2A] border border-surface-200 dark:border-surface-700 rounded-xl text-surface-900 dark:text-white placeholder-surface-400 dark:placeholder-surface-500 focus:ring-2 focus:ring-success-500 focus:outline-none"
                />
                <User className="w-3.5 h-3.5 text-surface-500 dark:text-surface-500 absolute left-2.5 top-3" />
              </div>
            </div>

            <div>
              <label htmlFor="seller-signup-business-brand-name" className="block text-surface-700 dark:text-surface-300 font-semibold mb-1">{t('businessBrandName')} *</label>
              <input id="seller-signup-business-brand-name"
                type="text"
                required
                placeholder="e.g. Apex Audio Labs"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-2.5 bg-surface-50 dark:bg-[#181F2A] border border-surface-200 dark:border-surface-700 rounded-xl text-surface-900 dark:text-white placeholder-surface-400 dark:placeholder-surface-500 focus:ring-2 focus:ring-success-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="seller-signup-official-email" className="block text-surface-700 dark:text-surface-300 font-semibold mb-1">{t('officialEmail')} *</label>
              <div className="relative">
                <input id="seller-signup-official-email"
                  type="email"
                  required
                  placeholder="contact@brand.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-2.5 pl-8 bg-surface-50 dark:bg-[#181F2A] border border-surface-200 dark:border-surface-700 rounded-xl text-surface-900 dark:text-white placeholder-surface-400 dark:placeholder-surface-500 focus:ring-2 focus:ring-success-500 focus:outline-none"
                />
                <Mail className="w-3.5 h-3.5 text-surface-500 dark:text-surface-500 absolute left-2.5 top-3" />
              </div>
            </div>

            <div>
              <label htmlFor="seller-signup-account-password" className="block text-surface-700 dark:text-surface-300 font-semibold mb-1">{t('accountPassword')} {oauthProvider ? `(${t('optionalText')})` : '*'}</label>
              <div className="relative">
                <input id="seller-signup-account-password"
                  type={showPassword ? 'text' : 'password'}
                  required={!oauthProvider}
                  placeholder={oauthProvider ? t('optionalWhenSocial') : t('setSellerPassword')}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full p-2.5 pl-8 pr-9 bg-surface-50 dark:bg-[#181F2A] border border-surface-200 dark:border-surface-700 rounded-xl text-surface-900 dark:text-white placeholder-surface-400 dark:placeholder-surface-500 focus:ring-2 focus:ring-success-500 focus:outline-none"
                />
                <Lock className="w-3.5 h-3.5 text-surface-500 dark:text-surface-500 absolute left-2.5 top-3" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? t('hidePassword') : t('showPassword')}
                  title={showPassword ? t('hidePassword') : t('showPassword')}
                  className="absolute right-2.5 top-3 text-surface-400 hover:text-surface-600 dark:hover:text-surface-300 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="seller-signup-phone-number" className="block text-surface-700 dark:text-surface-300 font-semibold mb-1">{t('phoneNumber')} *</label>
              <div className="relative">
                <input id="seller-signup-phone-number"
                  type="tel"
                  required
                  placeholder="+880 1XXX-XXXXXX"
                  value={number}
                  onChange={(e) => setNumber(e.target.value)}
                  className="w-full p-2.5 pl-8 bg-surface-50 dark:bg-[#181F2A] border border-surface-200 dark:border-surface-700 rounded-xl text-surface-900 dark:text-white focus:ring-2 focus:ring-success-500 focus:outline-none"
                />
                <Phone className="w-3.5 h-3.5 text-surface-500 dark:text-surface-500 absolute left-2.5 top-3" />
              </div>
            </div>

            <div>
              <label htmlFor="seller-signup-logo-url" className="block text-surface-700 dark:text-surface-300 font-semibold mb-1">{t('logoUrl')}</label>
              <div className="relative">
                <input id="seller-signup-logo-url"
                  type="url"
                  placeholder="https://..."
                  value={logo}
                  onChange={(e) => setLogo(e.target.value)}
                  className="w-full p-2.5 pl-8 bg-surface-50 dark:bg-[#181F2A] border border-surface-200 dark:border-surface-700 rounded-xl text-surface-900 dark:text-white focus:ring-2 focus:ring-success-500 focus:outline-none"
                />
                <Image className="w-3.5 h-3.5 text-surface-500 dark:text-surface-500 absolute left-2.5 top-3" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="seller-signup-payout-method" className="mb-1 block font-semibold text-surface-700 dark:text-surface-300">{t('payoutMethod')} *</label>
              <select id="seller-signup-payout-method" required value={payoutMethod} onChange={(event) => setPayoutMethod(event.target.value as 'bkash' | 'bank' | '')} className="w-full rounded-xl border border-surface-200 bg-surface-50 p-2.5 text-surface-900 focus:ring-2 focus:ring-success-500 dark:border-surface-700 dark:bg-[#181F2A] dark:text-white">
                <option value="">{t('chooseMethod')}</option>
                <option value="bkash">bKash</option>
                <option value="bank">{t('bankAccount')}</option>
              </select>
            </div>
            <div>
              <label htmlFor="seller-signup-payout-account" className="mb-1 block font-semibold text-surface-700 dark:text-surface-300">{t('payoutAccount')} *</label>
              <input id="seller-signup-payout-account" required minLength={6} maxLength={100} value={payoutAccount} onChange={(event) => setPayoutAccount(event.target.value)} placeholder={t('accountNumberPlaceholder')} className="w-full rounded-xl border border-surface-200 bg-surface-50 p-2.5 text-surface-900 focus:ring-2 focus:ring-success-500 dark:border-surface-700 dark:bg-[#181F2A] dark:text-white" />
            </div>
            <div>
              <label htmlFor="seller-signup-business-reg-number" className="mb-1 block font-semibold text-surface-700 dark:text-surface-300">{t('businessRegNumber')}</label>
              <input id="seller-signup-business-reg-number" maxLength={100} value={businessRegistrationNumber} onChange={(event) => setBusinessRegistrationNumber(event.target.value)} placeholder={t('ifApplicablePlaceholder')} className="w-full rounded-xl border border-surface-200 bg-surface-50 p-2.5 text-surface-900 focus:ring-2 focus:ring-success-500 dark:border-surface-700 dark:bg-[#181F2A] dark:text-white" />
            </div>
            <div>
              <label htmlFor="seller-signup-gov-id-doc" className="mb-1 block font-semibold text-surface-700 dark:text-surface-300">{t('govIdDoc')} *</label>
              <input id="seller-signup-gov-id-doc" required type="file" accept="application/pdf,image/jpeg,image/png" onChange={(event) => void handleIdentityDocumentChange(event)} className="w-full text-xs text-surface-600 file:mr-2 file:rounded-lg file:border-0 file:bg-success-100 file:px-3 file:py-2 file:font-semibold file:text-success-800 dark:text-surface-300 dark:file:bg-success-950 dark:file:text-success-200" />
              {identityDocumentFileName && <p className="mt-1 text-micro text-success-700 dark:text-success-300">{identityDocumentFileName}</p>}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between gap-3 mb-1">
              <label htmlFor="seller-signup-brand-story-description" className="block text-surface-700 dark:text-surface-300 font-semibold">{t('brandStoryDescription')}</label>
              <button
                type="button"
                onClick={handleGenerateDescription}
                disabled={isGeneratingDescription}
                className="inline-flex items-center gap-1.5 text-success-700 dark:text-success-300 font-semibold hover:text-success-800 dark:hover:text-success-200 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-success-500 rounded-md"
              >
                <Sparkles className="w-3.5 h-3.5" />
                {isGeneratingDescription ? t('drafting') : t('generateWithAi')}
              </button>
            </div>
            <textarea id="seller-signup-brand-story-description"
              rows={2}
              placeholder={t('brandDescriptionPlaceholder')}
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                setDescriptionError(null);
              }}
              className="w-full p-2.5 bg-surface-50 dark:bg-[#181F2A] border border-surface-200 dark:border-surface-700 rounded-xl text-surface-900 dark:text-white focus:ring-2 focus:ring-success-500 focus:outline-none"
            />
            {descriptionError && <p role="alert" className="mt-1 text-danger-600 dark:text-danger-300">{descriptionError}</p>}
          </div>

          <div className="pt-2 border-t border-surface-100 dark:border-surface-800">
            <h4 className="font-semibold text-surface-900 dark:text-white mb-2 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-success-500" /> {t('businessHqAddress')}
            </h4>
            <div className="mb-3" role="group" aria-labelledby="seller-signup-location">
              <p id="seller-signup-location" className="block text-surface-600 dark:text-surface-400 mb-1">{t('locationLabel')} *</p>
              <AccountLocationPicker
                onAddressSelected={(selectedAddress) => {
                  setHasSelectedLocation(Boolean(selectedAddress));
                  setAddress((currentAddress) => selectedAddress
                    ? { ...currentAddress, ...selectedAddress }
                    : { ...currentAddress, Street: '', City: '', Postal_Code: '' });
                }}
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="seller-signup-house-suite-building" className="block text-surface-600 dark:text-surface-400 mb-1">{t('houseSuiteBuilding')}</label>
                <input id="seller-signup-house-suite-building"
                  type="text"
                  placeholder="e.g. Suite 400"
                  value={address.House_Name}
                  onChange={(e) => setAddress({ ...address, House_Name: e.target.value })}
                  className="w-full p-2 bg-surface-50 dark:bg-[#181F2A] border border-surface-200 dark:border-surface-700 rounded-xl text-surface-900 dark:text-white focus:ring-2 focus:ring-success-500 focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="seller-signup-street-address" className="block text-surface-600 dark:text-surface-400 mb-1">{t('streetAddress')} *</label>
                <input id="seller-signup-street-address"
                  type="text"
                  required
                  placeholder="e.g. 88 Innovation Way"
                  value={address.Street}
                  onChange={(e) => setAddress({ ...address, Street: e.target.value })}
                  className="w-full p-2 bg-surface-50 dark:bg-[#181F2A] border border-surface-200 dark:border-surface-700 rounded-xl text-surface-900 dark:text-white focus:ring-2 focus:ring-success-500 focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="seller-signup-city" className="block text-surface-600 dark:text-surface-400 mb-1">{t('city')} *</label>
                <input id="seller-signup-city"
                  type="text"
                  required
                  placeholder="e.g. Austin"
                  value={address.City}
                  onChange={(e) => setAddress({ ...address, City: e.target.value })}
                  className="w-full p-2 bg-surface-50 dark:bg-[#181F2A] border border-surface-200 dark:border-surface-700 rounded-xl text-surface-900 dark:text-white focus:ring-2 focus:ring-success-500 focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="seller-signup-postal-code" className="block text-surface-600 dark:text-surface-400 mb-1">{t('postalCodeLabel')}</label>
                <input id="seller-signup-postal-code"
                  type="text"
                  placeholder="e.g. 78701"
                  value={address.Postal_Code}
                  onChange={(e) => setAddress({ ...address, Postal_Code: e.target.value })}
                  className="w-full p-2 bg-surface-50 dark:bg-[#181F2A] border border-surface-200 dark:border-surface-700 rounded-xl text-surface-900 dark:text-white focus:ring-2 focus:ring-success-500 focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="pt-3 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-surface-600 hover:bg-surface-100 dark:text-surface-400 dark:hover:bg-surface-800 rounded-full transition-colors cursor-pointer"
            >
              {t('cancel')}
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex items-center gap-2 px-6 py-2.5 bg-success-600 hover:bg-success-500 text-white font-bold rounded-full shadow-lg shadow-success-500/30 disabled:opacity-50 transition-all cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>{isSubmitting ? t('submittingApplication') : t('submitApplication')}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
