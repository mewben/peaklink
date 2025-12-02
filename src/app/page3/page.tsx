import { Button } from "@/components/ui/button";
import { ChevronLeft } from "lucide-react";
// import Canvas2 from "@/components/Canvas2";
// import Canvas3 from "@/components/Canvas3";

export default function Home() {
    return (
        <div className="flex min-h-screen items-center justify-center font-sans dark:bg-black">
            <main className="relative flex min-h-screen w-full max-w-[402px] flex-col items-center bg-white dark:bg-black sm:items-start py-8 px-2">
                <div className="w-full flex flex-row gap-2 items-center justify-between">
                    <div className="w-10">
                        <Button variant="ghost" size="icon-lg"><ChevronLeft className="size-6" strokeWidth={1} /></Button>
                    </div>
                    <div className="text-lg font-medium text-center leading-[22px]">
                        <div>Story Share</div>
                        <div>Customize Your Story Template</div>
                    </div>
                    <div className="w-10">
                    </div>
                </div>
                {/* <Canvas2 /> */}
                {/* <Canvas3 /> */}
                <div className="absolute bottom-12 left-0 right-0 w-full p-6">
                    <Button variant="default" className="w-full rounded-full" size="lg">Next</Button>
                </div>
            </main>
        </div>
    )

}
