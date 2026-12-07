"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  projectTypes,
  quoteSchema,
  type QuoteFormValues,
} from "@/lib/quote/schema";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

type FormStatus = "idle" | "submitting" | "success" | "error";

const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${siteConfig.email}`;

export function QuoteForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      name: "",
      email: "",
      projectType: undefined,
      budget: "",
      message: "",
      website: "",
    },
  });

  async function onSubmit(values: QuoteFormValues) {
    setStatus("submitting");
    setErrorMessage("");

    // Honeypot: pretend success so bots get no signal.
    if (values.website && values.website.length > 0) {
      setStatus("success");
      reset();
      return;
    }

    const messageBody = [
      `Project type: ${values.projectType}`,
      values.budget ? `Budget: ${values.budget}` : null,
      "",
      values.message,
    ]
      .filter((line) => line !== null)
      .join("\n");

    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          message: messageBody,
          _subject: `Quote request: ${values.projectType} | ${siteConfig.name}`,
          _template: "table",
          _captcha: "false",
        }),
      });

      const payload = (await response.json().catch(() => null)) as {
        success?: string | boolean;
        message?: string;
        error?: string;
      } | null;

      // FormSubmit returns HTTP 200 with success:"false" for activation /
      // origin failures — never treat status alone as delivery success.
      const delivered =
        payload?.success === true || payload?.success === "true";

      if (!response.ok || !delivered) {
        throw new Error(
          payload?.message ??
            payload?.error ??
            "Unable to send request. Please try again or email us directly."
        );
      }

      setStatus("success");
      reset();
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error ? error.message : "Unable to send request."
      );
    }
  }

  if (status === "success") {
    return (
      <div aria-live="polite" aria-atomic="true">
        <div className="border border-hairline bg-[#f1f1f1] p-8">
          <p className="label-mono text-steel-dark">Request received</p>
          <h3 className="mt-3 text-display-md font-medium text-charcoal">
            Thank you. Your enquiry has been received.
          </h3>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-steel-dark">
            We will review your project details and follow up by email about the
            next practical step.
          </p>
          <Button
            type="button"
            variant="darkOutline"
            className="mt-6"
            onClick={() => setStatus("idle")}
          >
            Send another request
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="relative space-y-6"
      noValidate
    >
      {/* Honeypot — visually hidden from users */}
      <div
        className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
        aria-hidden="true"
      >
        <Label htmlFor="website">Website</Label>
        <Input
          id="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <div>
        <Label htmlFor="name">Name</Label>
        <Input id="name" autoComplete="name" {...register("name")} />
        {errors.name ? (
          <p className="mt-2 text-xs text-destructive">{errors.name.message}</p>
        ) : null}
      </div>

      <div>
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          autoComplete="email"
          {...register("email")}
        />
        {errors.email ? (
          <p className="mt-2 text-xs text-destructive">{errors.email.message}</p>
        ) : null}
      </div>

      <div>
        <Label htmlFor="projectType">Project type</Label>
        <Controller
          name="projectType"
          control={control}
          render={({ field }) => (
            <Select
              value={field.value ?? null}
              onValueChange={(value) => field.onChange(value)}
            >
              <SelectTrigger
                id="projectType"
                className={cn(
                  "h-12 w-full rounded-none border-0 border-b border-hairline bg-transparent px-0 text-base font-medium tracking-[-0.01em] text-charcoal shadow-none focus-visible:border-charcoal focus-visible:ring-0 data-[size=default]:h-12 [&_svg]:opacity-50",
                  !field.value && "text-steel-dark/70"
                )}
              >
                <SelectValue placeholder="Select project type" />
              </SelectTrigger>
              <SelectContent className="rounded-none border-hairline bg-white text-charcoal shadow-lg ring-0">
                {projectTypes.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
        {errors.projectType ? (
          <p className="mt-2 text-xs text-destructive">
            {errors.projectType.message}
          </p>
        ) : null}
      </div>

      <div>
        <Label htmlFor="budget">Budget (optional)</Label>
        <Input id="budget" placeholder="Approximate range" {...register("budget")} />
        {errors.budget ? (
          <p className="mt-2 text-xs text-destructive">
            {errors.budget.message}
          </p>
        ) : null}
      </div>

      <div>
        <Label htmlFor="message">Project brief</Label>
        <Textarea
          id="message"
          placeholder="Location, civil or interior scope, timeline, and any structural requirements."
          {...register("message")}
        />
        {errors.message ? (
          <p className="mt-2 text-xs text-destructive">
            {errors.message.message}
          </p>
        ) : null}
      </div>

      <div aria-live="polite" aria-atomic="true">
        {status === "error" ? (
          <p className="text-sm text-destructive">{errorMessage}</p>
        ) : null}
      </div>

      <p className="text-xs leading-relaxed text-steel-dark">
        We use your details only to respond to this enquiry and schedule a site
        visit. See our{" "}
        <Link href="/privacy" className="underline hover:text-charcoal">
          privacy policy
        </Link>{" "}
        and{" "}
        <Link href="/terms" className="underline hover:text-charcoal">
          terms of use
        </Link>
        .
      </p>

      <Button type="submit" size="lg" disabled={status === "submitting"}>
        {status === "submitting" ? "Sending..." : "Send enquiry"}
      </Button>
      <p className="text-xs text-steel-dark">
        By submitting you agree to our{" "}
        <Link href="/privacy" className="underline hover:text-charcoal">
          privacy policy
        </Link>{" "}
        and{" "}
        <Link href="/terms" className="underline hover:text-charcoal">
          terms of use
        </Link>
        .
      </p>
    </form>
  );
}
