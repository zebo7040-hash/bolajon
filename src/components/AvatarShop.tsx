import React from 'react';
import { Child, AvatarItem, Language } from '../types';
import { t } from '../lib/i18n';
import { playSoundEffect } from '../lib/audio';
import { ShoppingBag, Coins, Check, Sparkles, X } from 'lucide-react';

interface AvatarShopProps {
  child: Child;
  avatarItems: AvatarItem[];
  language: Language;
  onClose: () => void;
  onBuyOrEquip: (itemId: string, action: 'buy' | 'equip') => void;
}

export const AvatarShop: React.FC<AvatarShopProps> = ({
  child,
  avatarItems,
  language,
  onClose,
  onBuyOrEquip
}) => {
  const handleItemAction = (item: AvatarItem) => {
    const isUnlocked = child.unlocked_avatar_items.includes(item.id);
    if (!isUnlocked) {
      if (child.coins < item.price_coins) {
        playSoundEffect('click');
        alert(t('not_enough_coins', language));
        return;
      }
      playSoundEffect('coin');
      onBuyOrEquip(item.id, 'buy');
    } else {
      playSoundEffect('click');
      onBuyOrEquip(item.id, 'equip');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden border-4 border-amber-300 flex flex-col max-h-[90vh]">
        {/* Shop Header */}
        <div className="bg-gradient-to-r from-amber-400 via-orange-400 to-amber-500 p-5 text-slate-900 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white/30 backdrop-blur-md flex items-center justify-center text-2xl shadow-inner">
              🛍️
            </div>
            <div>
              <h2 className="text-xl font-black">{t('shop', language)}</h2>
              <p className="text-xs font-extrabold text-amber-900">
                O'zingizning virtual qahramoningizni kiyintiring!
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-2xl shadow-sm text-xs font-black text-amber-900">
              <Coins className="w-4 h-4 text-amber-500 fill-amber-500" />
              <span>{child.coins} 🪙</span>
            </div>

            <button
              onClick={onClose}
              className="w-9 h-9 rounded-full bg-black/10 hover:bg-black/20 text-slate-800 font-bold flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Shop Item Grid */}
        <div className="p-6 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-4">
          {avatarItems.map((item) => {
            const isUnlocked = child.unlocked_avatar_items.includes(item.id);
            const isEquipped = child.equipped_avatar[item.type] === item.id;
            const itemName = item.name[language] || item.name['uz'];

            return (
              <div
                key={item.id}
                className={`p-4 rounded-2xl border-2 flex items-center justify-between gap-3 transition-all ${
                  isEquipped
                    ? 'bg-amber-50 border-amber-400 shadow-md'
                    : isUnlocked
                    ? 'bg-slate-50 border-slate-200'
                    : 'bg-white border-amber-100 hover:border-amber-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl border ${item.preview_style}`}>
                    {item.icon}
                  </div>
                  <div className="text-left space-y-0.5">
                    <h4 className="text-sm font-black text-slate-800">{itemName}</h4>
                    <span className="text-[11px] font-bold text-slate-400 uppercase">
                      {item.type}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => handleItemAction(item)}
                  className={`px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1 ${
                    isEquipped
                      ? 'bg-emerald-500 text-white'
                      : isUnlocked
                      ? 'bg-amber-500 text-white hover:bg-amber-600'
                      : 'bg-gradient-to-r from-amber-400 to-orange-400 text-slate-900 hover:from-amber-500 hover:to-orange-500'
                  }`}
                >
                  {isEquipped ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>{t('equipped', language)}</span>
                    </>
                  ) : isUnlocked ? (
                    <span>{t('equip', language)}</span>
                  ) : (
                    <>
                      <span>{item.price_coins} 🪙</span>
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
