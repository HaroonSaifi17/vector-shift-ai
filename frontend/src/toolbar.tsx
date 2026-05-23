import { DraggableNode } from "./draggableNode";
import { SubmitButton } from "./submit";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import {
  LogIn,
  LogOut,
  Type,
  Bot,
  StickyNote,
  GitMerge,
  Scissors,
  Filter,
  Clock,
  Text,
  Languages,
  Tags,
  Image,
  Globe,
} from "lucide-react";

export function PipelineToolbar() {
  return (
    <div className="flex flex-col bg-background shadow-sm">
      <Tabs defaultValue="sources" className="w-full flex-col gap-0">
        {/* Upper Header */}
        <div className="flex items-center justify-between px-6 py-2 border-b bg-card">
          <div className="flex items-center gap-8">
            <span className="text-lg font-bold text-primary tracking-tight">
              VectorShift AI
            </span>
            <TabsList className="h-9 px-1 py-1">
              <TabsTrigger value="sources" className="px-5 text-sm">
                Sources
              </TabsTrigger>
              <TabsTrigger value="ai" className="px-5 text-sm">
                AI
              </TabsTrigger>
              <TabsTrigger value="text" className="px-5 text-sm">
                Text
              </TabsTrigger>
              <TabsTrigger value="tools" className="px-5 text-sm">
                Tools
              </TabsTrigger>
            </TabsList>
          </div>

          {/* Submit Button on the Right */}
          <SubmitButton />
        </div>

        {/* Nodes Row */}
        <div className="py-2 px-6 bg-muted/30">
          <TabsContent value="sources" className="!mt-0 flex gap-2.5 flex-wrap">
            <DraggableNode
              type="customInput"
              label="Input"
              icon={<LogIn size={18} />}
            />
            <DraggableNode
              type="customOutput"
              label="Output"
              icon={<LogOut size={18} />}
            />
            <DraggableNode
              type="note"
              label="Note"
              icon={<StickyNote size={18} />}
            />
            <DraggableNode
              type="time"
              label="Time"
              icon={<Clock size={18} />}
            />
          </TabsContent>
          <TabsContent value="ai" className="!mt-0 flex gap-2.5 flex-wrap">
            <DraggableNode type="llm" label="LLM" icon={<Bot size={18} />} />
            <DraggableNode
              type="summarizer"
              label="Summarizer"
              icon={<Text size={18} />}
            />
            <DraggableNode
              type="translator"
              label="Translator"
              icon={<Languages size={18} />}
            />
            <DraggableNode
              type="categorizer"
              label="Categorizer"
              icon={<Tags size={18} />}
            />
          </TabsContent>
          <TabsContent value="text" className="!mt-0 flex gap-2.5 flex-wrap">
            <DraggableNode type="text" label="Text" icon={<Type size={18} />} />
            <DraggableNode
              type="combine"
              label="Combine"
              icon={<GitMerge size={18} />}
            />
            <DraggableNode
              type="chunk"
              label="Chunk"
              icon={<Scissors size={18} />}
            />
            <DraggableNode
              type="scraper"
              label="Scraper"
              icon={<Globe size={18} />}
            />
          </TabsContent>
          <TabsContent value="tools" className="!mt-0 flex gap-2.5 flex-wrap">
            <DraggableNode
              type="filter"
              label="Filter"
              icon={<Filter size={18} />}
            />
            <DraggableNode
              type="imageToText"
              label="Img→Text"
              icon={<Image size={18} />}
            />
          </TabsContent>
        </div>
      </Tabs>
      <Separator />
    </div>
  );
}
