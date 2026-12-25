"use client";

import * as React from "react";
import {
  Controller,
  ControllerProps,
  FieldPath,
  FieldValues,
  FormProvider,
  useFormContext,
  useFormState,
} from "react-hook-form";
import { cn } from "cn";
import { Label } from "@/components/ui/label";

const Form = FormProvider;

type FormItemContextValue = { name: string };
const FormItemContext = React.createContext<FormItemContextValue>(
  {} as FormItemContextValue
);

function FormField<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>(props: ControllerProps<TFieldValues, TName>) {
  return (
    <FormItemContext.Provider value={{ name: props.name }}>
      <Controller {...props} />
    </FormItemContext.Provider>
  );
}

function FormItem({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="form-item" className={cn("grid gap-2", className)} {...props} />;
}

function FormLabel({ className, ...props }: React.ComponentProps<typeof Label>) {
  const item = React.useContext(FormItemContext);
  const { getFieldState, formState } = useFormContext();
  const fieldState = getFieldState(item.name, formState);

  return (
    <Label
      data-slot="form-label"
      className={cn(fieldState.error && "text-destructive", className)}
      {...props}
    />
  );
}

function FormControl({ ...props }: React.ComponentProps<"div">) {
  return <div data-slot="form-control" {...props} />;
}

function FormMessage({ className, ...props }: React.ComponentProps<"p">) {
  const item = React.useContext(FormItemContext);
  const { getFieldState, formState } = useFormContext();
  const fieldState = getFieldState(item.name, formState);
  const body = fieldState.error ? String(fieldState.error.message) : props.children;

  if (!body) return null;
  return (
    <p
      data-slot="form-message"
      className={cn("text-sm text-destructive", className)}
      {...props}
    >
      {body}
    </p>
  );
}

export { Form, FormControl, FormField, FormItem, FormLabel, FormMessage };
