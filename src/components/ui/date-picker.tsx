"use client";

import * as Popover from "@radix-ui/react-popover";
import { CalendarDays } from "lucide-react";
import { useState } from "react";
import { DayPicker } from "react-day-picker";

import { cn } from "@/lib/utils";

import { fieldClassName } from "./input";

const display = new Intl.DateTimeFormat("en-US", { dateStyle: "medium" });

function localDate(value: string) {
  const date = new Date(`${value}T12:00:00`);
  return Number.isFinite(date.getTime()) ? date : undefined;
}

function toDateValue(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

type DatePickerProps = {
  id: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  labelledBy: string;
  min?: string;
  invalid?: boolean;
};

export function DatePicker({ id, name, value, onChange, labelledBy, min, invalid }: Readonly<DatePickerProps>) {
  const [open, setOpen] = useState(false);
  const selected = value ? localDate(value) : undefined;
  const earliest = min ? localDate(min) : undefined;

  return (
    <>
      <input type="hidden" name={name} value={value} />
      <Popover.Root open={open} onOpenChange={setOpen}>
        <Popover.Trigger
          id={id}
          aria-labelledby={`${labelledBy} ${id}-value`}
          aria-invalid={invalid || undefined}
          className={cn(fieldClassName, "flex min-w-0 items-center gap-2 text-start")}
        >
          <CalendarDays aria-hidden="true" className="size-4 shrink-0 text-primary" />
          <span id={`${id}-value`} className="truncate">
            {selected ? display.format(selected) : "Select date"}
          </span>
        </Popover.Trigger>
        <Popover.Portal>
          <Popover.Content
            align="start"
            sideOffset={6}
            collisionPadding={16}
            aria-labelledby={labelledBy}
            className="z-50 rounded-lg border border-border bg-popover p-3 shadow-panel"
            onOpenAutoFocus={(event) => event.preventDefault()}
          >
            <DayPicker
              mode="single"
              selected={selected}
              defaultMonth={selected ?? earliest}
              disabled={earliest ? { before: earliest } : undefined}
              onSelect={(day) => {
                onChange(day ? toDateValue(day) : "");
                setOpen(false);
              }}
              autoFocus
              showOutsideDays
              className="wanderly-calendar"
            />
          </Popover.Content>
        </Popover.Portal>
      </Popover.Root>
    </>
  );
}
