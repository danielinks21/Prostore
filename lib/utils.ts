// export { cn } from "cn"

import { clsx, type ClassValue } from "clsx"
import { twMerge } from "cn"
import { ZodError } from "zod"
import qs from 'query-string'

export function cn(...inputs: ClassValue[]) {

    return twMerge(clsx(inputs));
}

// convert prisma obj into a regular js object

export function convertToPlainObject<T>(value: T): T {
    return JSON.parse(JSON.stringify(value));
}

// Format number with decimal places 

export function formatNumberWithDecimal(num: number): string {
   const [int,decimal] = num.toString().split('.').toString().split('.');
return decimal ? `${int}.${decimal.padEnd(2, '0')}` : `${int}.00`;
}

export function formatError(error: unknown): string {
    if (error instanceof ZodError) {
        return error.issues
            .map(({ path, message }) => `${path.join(".")}: ${message}`)
            .join(". ");
    }

    if (
        typeof error === "object" &&
        error !== null &&
        "name" in error &&
        error.name === "PrismaClientKnownRequestError"
    ) {
        if ("code" in error && error.code === "P2002") {
            return "A record with this value already exists.";
        }

        return "A database error occurred. Please try again.";
    }

    if (error instanceof Error) {
        return error.message;
    }

    return "An unexpected error occurred.";
}


//round number to 2 decimal places
export function round2(valve: number | string) {
    if (typeof valve === "number") {
      return Math.round((valve + Number.EPSILON) * 100) / 100;
    } else if (typeof valve === "string") {
       return Math.round((Number(valve) + Number.EPSILON) * 100) / 100;
    } else {
        throw new Error ('Valve must be a number or string')
    }
}

const CURRENCY_FORMATTER = new Intl.NumberFormat('en-US', {
  currency: 'USD',
  style: 'currency',
  minimumFractionDigits: 2,
});

export function formatCurrency(amount: number | string | null) {
  if (typeof amount === 'number') {
    return CURRENCY_FORMATTER.format(amount);
  }
  if (typeof amount === 'string') {
    return CURRENCY_FORMATTER.format(Number(amount));
  }
  return 'NaN';
}

const NUMBER_FORMATTER = new Intl.NumberFormat('en-US');
export function formatNumber(number: number) {
  return NUMBER_FORMATTER.format(number);
}

export function formatId(id: string) {
  return `..${id.substring(id.length - 6)}`;
}

export const formatDateTime = (dateString: Date) => {
  const dateTimeOptions: Intl.DateTimeFormatOptions = {
    month: 'short',
    year: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    hour12: true,
  };
  const dateOptions: Intl.DateTimeFormatOptions = {
    weekday: 'short',
    month: 'short',
    year: 'numeric',
    day: 'numeric',
  };
  const timeOptions: Intl.DateTimeFormatOptions = {
    hour: 'numeric',
    minute: 'numeric',
    hour12: true,
  };

  return {
    dateTime: new Date(dateString).toLocaleString('en-US', dateTimeOptions),
    dateOnly: new Date(dateString).toLocaleString('en-US', dateOptions),
    timeOnly: new Date(dateString).toLocaleString('en-US', timeOptions),
  };
};

export function formUrlQuery({
  params,
  key,
  value,
}: {
  params: string;
  key: string;
  value: string | null;
}) {
  const query = qs.parse(params);
  query[key] = value;

  return qs.stringifyUrl(
    {
      url: window.location.pathname,
      query,
    },
    { skipNull: true }
  );
}