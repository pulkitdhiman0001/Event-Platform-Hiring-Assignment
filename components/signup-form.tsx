"use client"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { Textarea } from "./ui/textarea"
import { useEffect, useState } from "react"
import { NextResponse } from "next/server"

export function SignupForm({
  className,
  ...props
}: React.ComponentProps<"form">) {

  const [formData, setFormData] = useState({
    organization_name: "",
    email: "",
    phone: "",
    password: "",
    organization_description: ""
  })

  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    const res = await fetch("/api/auth/register", {
      method: "POST",
      body: JSON.stringify(formData),
      headers: {
        "Content-Type": "application/json"
      }
    })
    try {

      if (res.ok) {
        setError("")
        setSuccess(`Organization with name "${formData.organization_name}" successfully registered.`)
        setFormData({
          organization_name: "",
          email: "",
          phone: "",
          password: "",
          organization_description: ""
        })



        return NextResponse.json({ message: `Organization with name "${formData.organization_name}" successfully registered.` }, { status: 201 })
      }
      else {
        const data = await res.json()
        setSuccess("")
        setError(`Error Registering new organization. ${data.error}`)
      }
    } catch (error) {


      return NextResponse.json({ error: "Error Registering new organization" }, { status: 500 })
    }

  }

  useEffect(() => {
    if (!success) return;
    const timer = setTimeout(() => {
      setSuccess("")
    }, 4000);

    return () => clearTimeout(timer);
  }, [success])

  return (
    <form onSubmit={handleSubmit} className={cn("flex flex-col gap-6", className)} {...props}>
      <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold">Create your account</h1>
          <p className="text-sm text-balance text-muted-foreground">
            Fill in the form below to create your account
          </p>
        </div>
        <Field>
          <FieldLabel htmlFor="name">Organization Name</FieldLabel>
          <Input
            onChange={handleChange}
            value={formData.organization_name}
            id="organization_name"
            type="text"
            name="organization_name"
            placeholder="John Doe"
            required
            className="bg-background"
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="email">Work Email</FieldLabel>
          <Input
            onChange={handleChange}
            value={formData.email}
            id="email"
            name="email"
            type="email"
            placeholder="m@example.com"
            required
            className="bg-background"
          />

        </Field>
        <Field>
          <FieldLabel htmlFor="name">Phone</FieldLabel>
          <Input
            onChange={handleChange}
            value={formData.phone}
            id="phone"
            name="phone"
            type="number"
            placeholder="9999999999"
            required
            className="bg-background"
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="password">Password</FieldLabel>
          <Input
            onChange={handleChange}
            value={formData.password}
            name="password"
            id="password"
            type="password"
            required
            className="bg-background"
          />
          <FieldDescription>
            Must be at least 8 characters long.
          </FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="name">About your Organization</FieldLabel>
          <Textarea id="organization_description"
            name="organization_description" onChange={handleChange} value={formData.organization_description} placeholder="What Does your organization do?" />
        </Field>
        {error && <p className="text-sm text-destructive">{error}</p>}
        {success && <p className="text-sm text-green-500">{success}</p>}
        <Field>
          <Button type="submit">Create Account</Button>
        </Field>
        <FieldSeparator>Or</FieldSeparator>
        <Field>

          <FieldDescription className="px-6 text-center">
            Already have an account? <Link href="/login">Sign in</Link>
          </FieldDescription>
        </Field>
      </FieldGroup>
    </form>
  )
}
