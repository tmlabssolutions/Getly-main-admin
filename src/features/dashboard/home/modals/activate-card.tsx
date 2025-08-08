import Button from "@/shared/ui/Button";
import { Input } from "@mantine/core";
import { modals } from "@mantine/modals";
import { useState } from "react";
import { IMaskInput } from "react-imask";
import { toast } from "react-toastify";

export function ActivateCard() {
  const [expiry, setExpiry] = useState("");
  const [pan, setPan] = useState("");

  
  return (
    <div className="flex flex-col gap-5">
      <label className="text-sm font-medium text-gray-700">
        PAN Number
        <Input
          component={IMaskInput}
          mask="0000 0000 0000 0000"
          value={pan}
          onAccept={(value: string) => setPan(value)}
          placeholder="4563 4785 7548 8478"
          data-autofocus
          inputMode="numeric"
          className="mt-1"
        />
      </label>
      <label className="text-sm font-medium text-gray-700">
        Expiry Date (MM/YY)
        <Input
          component={IMaskInput}
          mask="00/00"
          value={expiry}
          onAccept={(value: string) => setExpiry(value)}
          placeholder="MM/YY"
          inputMode="numeric"
          className="mt-1"
        />
      </label>
      <Button
        fullWidth
        onClick={() => {
          setExpiry("");
          setPan("");
          toast.success("Card Activated");
          modals.closeAll();
        }}
      >
        Submit
      </Button>
    </div>
  );
}
