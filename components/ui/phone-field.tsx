"use client";

import Image from "next/image";
import { useMemo, type FormEvent } from "react";

import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectFilter,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import { COUNTRIES, dialCodeOf, type CountryCode } from "@/content/countries";
import { cn } from "@/lib/utils";

type PhoneFieldText = {
  country: string;
  search: string;
  empty: string;
  placeholder: string;
};

type PhoneFieldProps = {
  id: string;
  locale: string;
  text: PhoneFieldText;
  country: CountryCode;
  onCountryChange: (country: CountryCode) => void;
  defaultNumber?: string;
  isInvalid: boolean;
  describedBy?: string;
};

/** The number field takes digits only: other keys are refused and pasted text is cleaned. */
function rejectNonDigits(event: FormEvent<HTMLInputElement>) {
  const typed = (event.nativeEvent as InputEvent).data;
  if (typed && /\D/.test(typed)) event.preventDefault();
}

function keepDigits(event: FormEvent<HTMLInputElement>) {
  const input = event.currentTarget;
  const clean = input.value.replace(/\D/g, "");
  if (clean !== input.value) input.value = clean;
}

function Flag({ code, className }: { code: string; className?: string }) {
  return (
    <Image
      src={`/flags/${code.toLowerCase()}.svg`}
      alt=""
      width={24}
      height={16}
      unoptimized
      className={cn("h-4 w-6 shrink-0 rounded-[3px] border border-silver object-cover", className)}
    />
  );
}

/**
 * A mobile number: a country picker (flag, dial code, search by name or code) beside the number.
 * Country names come from the browser in the page language, so nothing is stored per language.
 * The form gets two values: `phoneCountry` (the code) and `phone` (what was typed).
 */
export function PhoneField({
  id,
  locale,
  text,
  country,
  onCountryChange,
  defaultNumber,
  isInvalid,
  describedBy,
}: PhoneFieldProps) {
  const options = useMemo(() => {
    const names = new Intl.DisplayNames([locale], { type: "region" });
    return COUNTRIES.map(([code, dial]) => ({ code, dial, name: names.of(code) ?? code })).sort(
      (a, b) => a.name.localeCompare(b.name, locale),
    );
  }, [locale]);

  return (
    <div className="flex gap-2" dir="ltr">
      <SelectFilter>
        <Select
          name="phoneCountry"
          value={country}
          onValueChange={(value) => value && onCountryChange(value as CountryCode)}
        >
          <SelectTrigger aria-label={text.country} className="w-auto min-w-30 shrink-0">
            <span className="flex items-center gap-2">
              <Flag code={country} />
              <span className="text-nav tabular-nums">+{dialCodeOf(country)}</span>
            </span>
          </SelectTrigger>
          <SelectContent
            dir={locale === "ar" ? "rtl" : "ltr"}
            className="w-[min(24rem,calc(100vw-2rem))]"
            search={{ label: text.search, placeholder: text.search, emptyText: text.empty }}
          >
            {options.map((option) => (
              <SelectItem
                key={option.code}
                value={option.code}
                label={`${option.name} +${option.dial}`}
              >
                <Flag code={option.code} />
                <span className="min-w-0 flex-1 truncate text-start">{option.name}</span>
                <span dir="ltr" className="text-nav text-slate-mute tabular-nums">
                  +{option.dial}
                </span>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </SelectFilter>
      <Input
        id={id}
        name="phone"
        type="tel"
        inputMode="numeric"
        pattern="[0-9]*"
        onBeforeInput={rejectNonDigits}
        onInput={keepDigits}
        autoComplete="tel-national"
        maxLength={30}
        placeholder={text.placeholder}
        defaultValue={defaultNumber}
        aria-invalid={isInvalid}
        aria-describedby={describedBy}
        className="min-w-0 flex-1"
      />
    </div>
  );
}
