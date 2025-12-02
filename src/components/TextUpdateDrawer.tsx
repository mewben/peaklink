'use client'

import { useEffect, useState } from "react"
import { useAtom } from "jotai"
import { selectedElementAtom } from "@/lib/canvas-atom"
import { CanvasElement } from "./canvas-types"
import {
    Drawer,
    DrawerContent,
    DrawerHeader,
    DrawerTitle,
    DrawerDescription,
    DrawerFooter,
    DrawerClose,
} from "@/components/ui/drawer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { z } from "zod"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"

interface TextUpdateDrawerProps {
    onUpdate: (id: string, updates: Partial<CanvasElement>) => void
}

const formSchema = z.object({
    text: z.string().min(1, "Text cannot be empty"),
})

export function TextUpdateDrawer({ onUpdate }: TextUpdateDrawerProps) {
    const [selectedElement, setSelectedElement] = useAtom(selectedElementAtom)
    const [isOpen, setIsOpen] = useState(false)

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            text: "",
        },
    })

    useEffect(() => {
        if (selectedElement && selectedElement.type === "text") {
            setIsOpen(true)
            form.setValue("text", selectedElement.content)
        } else {
            setIsOpen(false)
        }
    }, [selectedElement, form])

    const handleOpenChange = (open: boolean) => {
        setIsOpen(open)
        if (!open) {
            // Optional: clear selection when closing?
            // setSelectedElement(null) 
            // User might want to keep selection but just close drawer.
        }
    }

    if (!selectedElement || selectedElement.type !== "text") return null

    return (
        <Drawer open={isOpen} onOpenChange={handleOpenChange}>
            <DrawerContent>
                <div className="mx-auto w-full max-w-sm">
                    <DrawerHeader>
                        <DrawerTitle>Edit Text</DrawerTitle>
                        <DrawerDescription>Make changes to your text element here.</DrawerDescription>
                    </DrawerHeader>
                    <div className="p-4 pb-0">
                        <Form {...form}>
                            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                                <FormField
                                    control={form.control}
                                    name="text"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Text Content</FormLabel>
                                            <FormControl>
                                                <Input
                                                    placeholder="Enter text"
                                                    {...field}
                                                    onChange={(e) => {
                                                        field.onChange(e);
                                                        if (selectedElement) {
                                                            onUpdate(selectedElement.id, { content: e.target.value });
                                                        }
                                                    }}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </form>
                        </Form>
                    </div>
                    <DrawerFooter>
                        <DrawerClose asChild>
                            <Button variant="outline">Close</Button>
                        </DrawerClose>
                    </DrawerFooter>
                </div>
            </DrawerContent>
        </Drawer>
    )
}
