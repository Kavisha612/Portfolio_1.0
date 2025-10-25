"use client";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable";
export default function HomePage() {
  return (
   <div className="m-10 h-screen bg-black">
    <div className="flex flex-row gap-6 bg-gray-400 p-[3%] h-[50%]">
        <div className="flex w-[25%] aspect-[1/1] items-center justify-center rounded-full bg-gray-300">
            {/* Image div */}
        </div>
        <div className="flex w-[55%] items-center justify-start text-8xl bg-gray-300">
            {/* Header Name div */}
            <h1>Kavisha Gupta</h1>
        </div>
        <div className="flex items-center justify-start w-[20%] bg-gray-300">
            Eduvcation goes here
        </div>
    </div>
   </div>
  );
}
