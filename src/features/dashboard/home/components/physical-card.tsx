import { Paper, Text } from "@mantine/core";
import React from "react";

interface CardData {
  color: string;
  cardHolderName: string;
  expiryMonth: string;
  expiryYear: string;
  cvv: string;
  pan: string;
  walletBalance: number | string;
}

interface PhysicalCardProps {
  cardData: CardData;
}

export default function PhysicalCard({ cardData }: PhysicalCardProps) {
  return (
    <div className="flex flex-col items-center  w-[400px]">
      <Paper
        radius={24}
        shadow={'lg'}
        p={24}
        bg={'#0F184C'}
        className="bg-[#0F184C] text-white  rounded-2xl flex flex-col gap-4 max-w-md w-full"
      >
        <div className="flex items-center gap-3 mb-2">
          <span className="font-bold text-lg ">
            {cardData.cardHolderName}
          </span>
          <span className="text-xs bg-[var(--primary-subtle)] text-[var(--primary-deep)] px-2 py-1 rounded">
            Card Holder
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-mono text-xl tracking-widest text-gray-300">
            {`**** **** **** ${cardData.pan.slice(-4)}`}
          </span>
          <span className="text-xs text-gray-400 ml-2">Card Number</span>
        </div>
        <div className="flex gap-8 mt-2">
          <div className="flex flex-col">
            <span className="text-xs text-gray-400">Expiry</span>
            <span className="font-semibold text-gray-700">
              {cardData.expiryMonth}/{cardData.expiryYear}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-xs text-gray-400">CVV</span>
            <span className="font-semibold text-gray-700">***</span>
          </div>
          <div className="flex flex-col">
            <span className="text-xs text-gray-400">Balance</span>
            <span className="font-semibold text-[var(--primary)]">
              NGN {Number(cardData.walletBalance).toLocaleString(undefined, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2 mt-4">
          <span className="text-xs text-gray-400">Brand</span>
          <div className="flex flex-row items-center ml-2">
            <div className="w-6 h-6 rounded-full bg-[#EB001B] mr-[-8px] border-2 border-white" />
            <div className="w-6 h-6 rounded-full bg-[#F79E1B] border-2 border-white" />
          </div>
          <span className="ml-2 text-xs text-gray-500">MasterCard</span>
        </div>
      </Paper>
    </div>
  );
}
