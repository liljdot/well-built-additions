"use client"

// import { useMutation } from "@tanstack/react-query"
import { useState } from "react"
// import toast, { Toaster } from "react-hot-toast"

interface FormData {
    name: string
    phone: string
    message: string
}

const ContactForm: React.FC = () => {
    const [formData, setFormData] = useState<FormData>({
        name: "",
        phone: "",
        message: ""
    })

    // const { mutateAsync, isPending } = useMutation({
    //     mutationFn: () => fetch("/api/send", {
    //         method: "POST",
    //         body: JSON.stringify(formData)
    //     })
    // })

    const updateFormData = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    //     e.preventDefault()

    //     mutateAsync()
    //         .then(() => {
    //             toast.success("Message has been sent.")
    //             setFormData({ message: "", name: "", phone: "" })
    //         }
    //         )
    //         .catch(err => toast.error(`Error sending message: ${err.message}`))
    }

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-5 font-open-sans">
            {/* <Toaster /> */}
            <label className="input w-full bg-transparent border border-white rounded-none">
                <input name="name" type="name" className="grow" placeholder="Name" value={formData.name} onChange={updateFormData} />
            </label>
            <label className="input w-full bg-transparent border border-white rounded-none">
                <input name="phone" type="number" className="grow" placeholder="Phone Number" value={formData.phone} onChange={updateFormData} />
            </label>
            <textarea name="message" className="textarea w-full bg-transparent border border-white h-36 rounded-none" placeholder="Your Enquiry" value={formData.message} onChange={updateFormData}></textarea>
            <button disabled={false} type="submit" className="btn w-full bg-white text-primary border-accent border rounded-none">
                {
                    false ? <span className="loading loading-spinner loading-xl" />
                        : "Submit"
                }
            </button>
        </form>
    )
}

export default ContactForm